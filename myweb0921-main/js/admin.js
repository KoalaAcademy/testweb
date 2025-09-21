// ===== ADMIN PANEL FUNCTIONALITY =====
class AdminPanel {
    constructor() {
        this.currentEditingProject = null;
        this.techTags = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadDashboard();
        this.loadProfile();
        this.loadSettings();
    }

    // 綁定事件
    bindEvents() {
        // 選單切換
        $('.admin-tab-link').on('click', (e) => {
            e.preventDefault();
            const tabName = $(e.target).closest('a').data('tab');
            this.switchTab(tabName);
        });

        // 表單提交
        $('#profileForm').on('submit', (e) => {
            e.preventDefault();
            this.saveProfile();
        });

        $('#settingsForm').on('submit', (e) => {
            e.preventDefault();
            this.saveSettings();
        });

        $('#addProjectForm').on('submit', (e) => {
            e.preventDefault();
            this.saveProject();
        });

        // 技術標籤輸入
        $('#projectTechInput').on('keypress', (e) => {
            if (e.which === 13) {
                e.preventDefault();
                this.addTechTag();
            }
        });

        // 個人照片預覽
        $('#profileImageInput').on('change', (e) => {
            this.previewProfileImage(e.target);
        });
    }

    // 切換標籤頁
    switchTab(tabName) {
        // 移除所有 active 狀態
        $('.admin-tab-link').removeClass('active');
        $('.admin-tab-content').removeClass('active');

        // 添加 active 狀態
        $(`.admin-tab-link[data-tab="${tabName}"]`).addClass('active');
        $(`#${tabName}`).addClass('active');

        // 載入對應資料
        switch (tabName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'projects':
                this.loadProjects();
                break;
            case 'categories':
                this.loadCategories();
                break;
            case 'messages':
                this.loadMessages();
                break;
        }
    }

    // 載入控制台
    loadDashboard() {
        const analytics = window.storage.getAnalytics();
        const projects = window.storage.getProjects();
        const messages = window.storage.getContactMessages();

        // 更新統計數據
        $('#totalProjects').text(projects.length);
        $('#totalViews').text(analytics.totalViews);
        $('#totalLikes').text(analytics.totalLikes);
        $('#totalMessages').text(messages.length);

        // 載入最新專案
        this.loadRecentProjects();
    }

    // 載入最新專案
    loadRecentProjects() {
        const projects = window.storage.getProjects()
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);

        const container = $('#recentProjects');
        container.empty();

        if (projects.length === 0) {
            container.html('<p class="text-muted">尚未建立任何專案</p>');
            return;
        }

        projects.forEach(project => {
            const projectCard = $(`
                <div class="d-flex align-items-center mb-3 p-3 border rounded">
                    <img src="${project.images[0]}" alt="${project.title}"
                         class="image-preview me-3">
                    <div class="flex-grow-1">
                        <h6 class="mb-1">${project.title}</h6>
                        <small class="text-muted">${project.category}</small>
                        <div class="mt-1">
                            <small class="text-primary">
                                <i class="fas fa-heart"></i> ${project.likes || 0}
                                <i class="fas fa-eye ms-2"></i> ${project.views || 0}
                            </small>
                        </div>
                    </div>
                    <div>
                        <button class="btn btn-sm btn-outline-primary" onclick="admin.editProject('${project.id}')">
                            編輯
                        </button>
                    </div>
                </div>
            `);
            container.append(projectCard);
        });
    }

    // 載入作品列表
    loadProjects() {
        const projects = window.storage.getProjects();
        const tbody = $('#projectsTable');
        tbody.empty();

        projects.forEach(project => {
            const row = $(`
                <tr>
                    <td>
                        <img src="${project.images[0]}" alt="${project.title}" class="image-preview">
                    </td>
                    <td>
                        <strong>${project.title}</strong>
                        ${project.featured ? '<span class="badge bg-warning ms-2">精選</span>' : ''}
                    </td>
                    <td>${project.category}</td>
                    <td>${project.views || 0}</td>
                    <td>${project.likes || 0}</td>
                    <td>${new Date(project.createdAt).toLocaleDateString('zh-TW')}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary action-btn" onclick="admin.editProject('${project.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger action-btn" onclick="admin.deleteProject('${project.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-info action-btn" onclick="admin.toggleFeatured('${project.id}')">
                            <i class="fas fa-star"></i>
                        </button>
                    </td>
                </tr>
            `);
            tbody.append(row);
        });
    }

    // 載入個人資料
    loadProfile() {
        const profile = window.storage.getProfile();

        if (profile) {
            $('#profileImagePreview').attr('src', profile.avatar);
            $('#profileName').val(profile.name);
            $('#profileTitle').val(profile.title);
            $('#profileLocation').val(profile.location);
            $('#profileExperience').val(profile.experience);
            $('#profileBio').val(profile.bio);
            $('#profileEmail').val(profile.email);
            $('#profilePhone').val(profile.phone);
            $('#profileGithub').val(profile.github);
            $('#profileLinkedin').val(profile.linkedin);
            $('#profileWebsite').val(profile.website);
        }
    }

    // 載入分類
    loadCategories() {
        const categories = window.storage.getCategories();
        const projects = window.storage.getProjects();
        const tbody = $('#categoriesTable');
        tbody.empty();

        categories.forEach(category => {
            const projectCount = projects.filter(p => p.category === category.name).length;

            const row = $(`
                <tr>
                    <td>${category.name}</td>
                    <td>
                        <span class="badge" style="background-color: ${category.color}">
                            ${category.color}
                        </span>
                    </td>
                    <td>${projectCount}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary action-btn" onclick="admin.editCategory('${category.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger action-btn" onclick="admin.deleteCategory('${category.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `);
            tbody.append(row);
        });

        // 更新專案表單中的分類選項
        this.updateCategoryOptions();
    }

    // 載入聯絡訊息
    loadMessages() {
        const messages = window.storage.getContactMessages();
        const tbody = $('#messagesTable');
        tbody.empty();

        messages.forEach(message => {
            const row = $(`
                <tr>
                    <td>${message.name}</td>
                    <td>${message.email}</td>
                    <td>${message.subject || '無主旨'}</td>
                    <td>${new Date(message.timestamp).toLocaleDateString('zh-TW')}</td>
                    <td>
                        ${message.read ?
                            '<span class="badge bg-success">已讀</span>' :
                            '<span class="badge bg-warning">未讀</span>'
                        }
                    </td>
                    <td>
                        <button class="btn btn-sm btn-outline-info action-btn" onclick="admin.viewMessage('${message.id}')">
                            查看
                        </button>
                        ${!message.read ?
                            `<button class="btn btn-sm btn-outline-success action-btn" onclick="admin.markAsRead('${message.id}')">
                                標記已讀
                            </button>` : ''
                        }
                    </td>
                </tr>
            `);
            tbody.append(row);
        });
    }

    // 載入設定
    loadSettings() {
        const settings = window.storage.getSettings();

        if (settings && settings.theme) {
            $('#primaryColor').val(settings.theme.primaryColor);
            $('#backgroundColor').val(settings.theme.backgroundColor);
            $('#fontFamily').val(settings.theme.font);
            $('#layoutTemplate').val(settings.theme.layoutTemplate);
            $('#darkMode').prop('checked', settings.theme.darkMode);
        }
    }

    // 更新分類選項
    updateCategoryOptions() {
        const categories = window.storage.getCategories();
        const select = $('#projectCategory');
        select.empty();

        categories.forEach(category => {
            select.append(`<option value="${category.name}">${category.name}</option>`);
        });
    }

    // 顯示新增專案模態框
    showAddProjectModal() {
        this.currentEditingProject = null;
        this.techTags = [];
        $('#addProjectModal .modal-title').text('新增專案');
        $('#addProjectForm')[0].reset();
        $('#projectTechTags').empty();
        this.updateCategoryOptions();

        const modal = new bootstrap.Modal(document.getElementById('addProjectModal'));
        modal.show();
    }

    // 編輯專案
    editProject(projectId) {
        const project = window.storage.getProject(projectId);
        if (!project) return;

        this.currentEditingProject = projectId;
        this.techTags = [...project.technologies];

        $('#addProjectModal .modal-title').text('編輯專案');
        $('#projectTitle').val(project.title);
        $('#projectDescription').val(project.description);
        $('#projectContent').val(project.content || '');
        $('#projectCategory').val(project.category);
        $('#projectImages').val(project.images.join(', '));
        $('#projectLiveUrl').val(project.liveUrl || '');
        $('#projectGithubUrl').val(project.githubUrl || '');
        $('#projectFeatured').prop('checked', project.featured);

        // 更新技術標籤
        this.updateTechTagsDisplay();
        this.updateCategoryOptions();

        const modal = new bootstrap.Modal(document.getElementById('addProjectModal'));
        modal.show();
    }

    // 刪除專案
    deleteProject(projectId) {
        if (confirm('確定要刪除這個專案嗎？此操作無法復原。')) {
            window.storage.deleteProject(projectId);
            this.loadProjects();
            this.loadDashboard();
            this.showToast('專案已刪除', 'success');
        }
    }

    // 切換精選狀態
    toggleFeatured(projectId) {
        const project = window.storage.getProject(projectId);
        if (project) {
            window.storage.updateProject(projectId, { featured: !project.featured });
            this.loadProjects();
            this.showToast(`專案已${project.featured ? '移出' : '設為'}精選`, 'success');
        }
    }

    // 儲存專案
    saveProject() {
        const projectData = {
            title: $('#projectTitle').val(),
            description: $('#projectDescription').val(),
            content: $('#projectContent').val(),
            category: $('#projectCategory').val(),
            images: $('#projectImages').val().split(',').map(url => url.trim()).filter(url => url),
            technologies: this.techTags,
            liveUrl: $('#projectLiveUrl').val(),
            githubUrl: $('#projectGithubUrl').val(),
            featured: $('#projectFeatured').prop('checked')
        };

        if (!projectData.title || !projectData.description || !projectData.category) {
            this.showToast('請填寫所有必填欄位', 'error');
            return;
        }

        if (projectData.images.length === 0) {
            projectData.images = ['https://via.placeholder.com/400x300?text=No+Image'];
        }

        if (this.currentEditingProject) {
            // 更新現有專案
            window.storage.updateProject(this.currentEditingProject, projectData);
            this.showToast('專案已更新', 'success');
        } else {
            // 新增專案
            window.storage.addProject(projectData);
            this.showToast('專案已新增', 'success');
        }

        // 關閉模態框並重新載入
        bootstrap.Modal.getInstance(document.getElementById('addProjectModal')).hide();
        this.loadProjects();
        this.loadDashboard();
    }

    // 新增技術標籤
    addTechTag() {
        const input = $('#projectTechInput');
        const tag = input.val().trim();

        if (tag && !this.techTags.includes(tag)) {
            this.techTags.push(tag);
            this.updateTechTagsDisplay();
            input.val('');
        }
    }

    // 移除技術標籤
    removeTechTag(tag) {
        this.techTags = this.techTags.filter(t => t !== tag);
        this.updateTechTagsDisplay();
    }

    // 更新技術標籤顯示
    updateTechTagsDisplay() {
        const container = $('#projectTechTags');
        container.empty();

        this.techTags.forEach(tag => {
            const tagElement = $(`
                <span class="tech-tag-item">
                    ${tag}
                    <span class="tech-tag-remove" onclick="admin.removeTechTag('${tag}')">
                        <i class="fas fa-times"></i>
                    </span>
                </span>
            `);
            container.append(tagElement);
        });
    }

    // 儲存個人資料
    saveProfile() {
        const profileData = {
            name: $('#profileName').val(),
            title: $('#profileTitle').val(),
            location: $('#profileLocation').val(),
            experience: $('#profileExperience').val(),
            bio: $('#profileBio').val(),
            email: $('#profileEmail').val(),
            phone: $('#profilePhone').val(),
            github: $('#profileGithub').val(),
            linkedin: $('#profileLinkedin').val(),
            website: $('#profileWebsite').val(),
            avatar: $('#profileImagePreview').attr('src')
        };

        // 保留現有的技能資料
        const currentProfile = window.storage.getProfile();
        if (currentProfile && currentProfile.skills) {
            profileData.skills = currentProfile.skills;
        }

        window.storage.updateProfile(profileData);
        this.showToast('個人資料已更新', 'success');
    }

    // 儲存設定
    saveSettings() {
        const currentSettings = window.storage.getSettings();

        const settings = {
            ...currentSettings,
            theme: {
                ...currentSettings.theme,
                primaryColor: $('#primaryColor').val(),
                backgroundColor: $('#backgroundColor').val(),
                font: $('#fontFamily').val(),
                layoutTemplate: $('#layoutTemplate').val(),
                darkMode: $('#darkMode').prop('checked')
            }
        };

        window.storage.updateSettings(settings);
        this.showToast('設定已儲存', 'success');
    }

    // 個人照片預覽
    previewProfileImage(input) {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                $('#profileImagePreview').attr('src', e.target.result);
            };
            reader.readAsDataURL(input.files[0]);
        }
    }

    // 查看訊息
    viewMessage(messageId) {
        const message = window.storage.getContactMessages().find(m => m.id === messageId);
        if (message) {
            alert(`
訊息詳情：

姓名：${message.name}
Email：${message.email}
主旨：${message.subject || '無主旨'}
日期：${new Date(message.timestamp).toLocaleString('zh-TW')}

訊息內容：
${message.message}
            `);

            // 標記為已讀
            if (!message.read) {
                this.markAsRead(messageId);
            }
        }
    }

    // 標記訊息為已讀
    markAsRead(messageId) {
        window.storage.markMessageAsRead(messageId);
        this.loadMessages();
        this.loadDashboard();
        this.showToast('訊息已標記為已讀', 'success');
    }

    // 匯出資料
    exportData() {
        const data = window.storage.exportData();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `portfolio-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showToast('資料已匯出', 'success');
    }

    // 匯入資料
    importData(input) {
        const file = input.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const success = window.storage.importData(e.target.result);
                    if (success) {
                        this.showToast('資料匯入成功', 'success');
                        this.loadDashboard();
                        this.loadProfile();
                        this.loadSettings();
                    } else {
                        this.showToast('資料匯入失敗', 'error');
                    }
                } catch (error) {
                    this.showToast('檔案格式錯誤', 'error');
                }
            };
            reader.readAsText(file);
        }
    }

    // 清除所有資料
    clearAllData() {
        if (confirm('確定要清除所有資料嗎？此操作無法復原！')) {
            if (confirm('這將刪除所有專案、訊息和設定。請再次確認！')) {
                window.storage.clear();
                window.storage.initializeData();
                this.showToast('所有資料已清除', 'warning');
                location.reload();
            }
        }
    }

    // 登出
    logout() {
        if (confirm('確定要登出嗎？')) {
            window.location.href = 'index.html';
        }
    }

    // Toast 通知
    showToast(message, type = 'info') {
        if (!$('.toast-container').length) {
            $('body').append('<div class="toast-container"></div>');
        }

        const toastId = 'toast' + Date.now();
        const iconClass = {
            'success': 'fas fa-check-circle text-success',
            'error': 'fas fa-exclamation-circle text-danger',
            'warning': 'fas fa-exclamation-triangle text-warning',
            'info': 'fas fa-info-circle text-info'
        }[type];

        const toast = $(`
            <div class="toast toast-${type}" id="${toastId}" role="alert">
                <div class="toast-header">
                    <i class="${iconClass} me-2"></i>
                    <strong class="me-auto">通知</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                </div>
                <div class="toast-body">${message}</div>
            </div>
        `);

        $('.toast-container').append(toast);
        const bsToast = new bootstrap.Toast(document.getElementById(toastId));
        bsToast.show();

        $(`#${toastId}`).on('hidden.bs.toast', function() {
            $(this).remove();
        });
    }
}

// 全域函數
function switchTab(tabName) {
    window.admin.switchTab(tabName);
}

function showAddProjectModal() {
    window.admin.showAddProjectModal();
}

function saveProject() {
    window.admin.saveProject();
}

function addTechTag() {
    window.admin.addTechTag();
}

function exposrtData() {
    window.admin.exportData();
}

function importData(input) {
    window.admin.importData(input);
}

function clearAllData() {
    window.admin.clearAllData();
}

function logout() {
    window.admin.logout();
}

// 初始化管理員面板
$(document).ready(() => {
    window.admin = new AdminPanel();
});
