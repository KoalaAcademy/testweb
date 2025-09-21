// ===== PORTFOLIO PAGE FUNCTIONALITY =====
class PortfolioPage {
    constructor() {
        this.currentPage = 1;
        this.projectsPerPage = 6;
        this.currentFilter = 'all';
        this.currentSort = 'newest';
        this.currentSearch = '';
        this.viewMode = 'grid';
        this.allProjects = [];
        this.filteredProjects = [];

        this.init();
    }

    init() {
        this.loadCategories();
        this.loadProjects();
        this.bindEvents();

        // 監聽分類變動事件
        $(document).on('categoriesUpdated', () => {
            this.updateCategories();
        });
    }

    // 載入分類選項
    loadCategories() {
        const categories = window.storage.getCategories();
        const categoryFilter = $('#categoryFilter');

        categoryFilter.empty();
        categoryFilter.append('<option value="all">所有分類</option>');

        categories.forEach(category => {
            categoryFilter.append(`<option value="${category.name}">${category.name}</option>`);
        });
    }

    // 動態更新分類下拉
    updateCategories() {
        const categories = window.storage.getCategories();
        const categoryFilter = $('#categoryFilter');
        const previousSelection = this.currentFilter;

        categoryFilter.empty();
        categoryFilter.append('<option value="all">所有分類</option>');

        categories.forEach(category => {
            categoryFilter.append(`<option value="${category.name}">${category.name}</option>`);
        });

        // 嘗試保留先前選擇
        if (categories.some(cat => cat.name === previousSelection)) {
            this.currentFilter = previousSelection;
            categoryFilter.val(previousSelection);
        } else {
            this.currentFilter = 'all';
            categoryFilter.val('all');
        }

        this.currentPage = 1;
        this.filterAndDisplayProjects();
    }

    // 載入作品
    loadProjects() {
        $('#loading').removeClass('d-none');

        setTimeout(() => {
            this.allProjects = window.storage.getProjects();
            this.filterAndDisplayProjects();
            $('#loading').addClass('d-none');
        }, 500);
    }

    // 綁定事件
    bindEvents() {
        // 搜尋功能
        $('#searchInput').on('input', (e) => {
            this.currentSearch = e.target.value;
            this.currentPage = 1;
            this.filterAndDisplayProjects();
        });

        // 分類篩選
        $('#categoryFilter').on('change', (e) => {
            this.currentFilter = e.target.value;
            this.currentPage = 1;
            this.filterAndDisplayProjects();
        });

        // 排序
        $('#sortBy').on('change', (e) => {
            this.currentSort = e.target.value;
            this.currentPage = 1;
            this.filterAndDisplayProjects();
        });

        // 檢視模式切換
        $('#gridView').on('click', () => this.setViewMode('grid'));
        $('#listView').on('click', () => this.setViewMode('list'));

        // 分頁點擊
        $(document).on('click', '.page-link', (e) => {
            e.preventDefault();
            const page = $(e.target).data('page');
            if (page && page !== this.currentPage) {
                this.currentPage = page;
                this.displayProjects();
                this.scrollToTop();
            }
        });
    }

    // 篩選和顯示作品
    filterAndDisplayProjects() {
        let projects = [...this.allProjects];

        if (this.currentSearch) {
            projects = projects.filter(project =>
                project.title.toLowerCase().includes(this.currentSearch.toLowerCase()) ||
                project.description.toLowerCase().includes(this.currentSearch.toLowerCase()) ||
                project.technologies.some(tech => tech.toLowerCase().includes(this.currentSearch.toLowerCase()))
            );
        }

        if (this.currentFilter !== 'all') {
            projects = projects.filter(project => project.category === this.currentFilter);
        }

        projects = this.sortProjects(projects);

        this.filteredProjects = projects;
        this.updateResultsCount();
        this.displayProjects();
        this.generatePagination();
    }

    // 排序作品
    sortProjects(projects) {
        switch (this.currentSort) {
            case 'newest':
                return projects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            case 'popular':
                return projects.sort((a, b) => (b.views || 0) - (a.views || 0));
            case 'likes':
                return projects.sort((a, b) => (b.likes || 0) - (a.likes || 0));
            case 'alphabetical':
                return projects.sort((a, b) => a.title.localeCompare(b.title));
            default:
                return projects;
        }
    }

    // 顯示作品
    displayProjects() {
        const container = $('#projectsContainer');
        const noResults = $('#noResults');

        const startIndex = (this.currentPage - 1) * this.projectsPerPage;
        const endIndex = startIndex + this.projectsPerPage;
        const projectsToShow = this.filteredProjects.slice(startIndex, endIndex);

        container.empty();

        if (projectsToShow.length === 0) {
            noResults.removeClass('d-none');
            return;
        } else {
            noResults.addClass('d-none');
        }

        projectsToShow.forEach(project => {
            container.append(this.createProjectCard(project));
        });

        container.find('.project-card').each(function(index) {
            $(this).css('animation-delay', `${index * 0.1}s`).addClass('animate-on-scroll');
        });
    }

    // 建立作品卡片
    createProjectCard(project) {
        const techTags = project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
        const cardClass = this.viewMode === 'list' ? 'col-12' : 'col-lg-4 col-md-6';

        return $(`
            <div class="${cardClass} mb-4">
                <div class="project-card h-100">
                    <div class="project-image">
                        <img src="${project.images[0]}" alt="${project.title}" loading="lazy">
                        <span class="project-category">${project.category}</span>
                        <div class="project-overlay">
                            <div class="project-actions">
                                <button class="btn btn-light btn-sm" onclick="portfolioPage.likeProject('${project.id}')" title="點讚">
                                    <i class="fas fa-heart"></i>
                                </button>
                                <button class="btn btn-light btn-sm" onclick="portfolioPage.shareProject('${project.id}')" title="分享">
                                    <i class="fas fa-share"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="project-tech mb-3">${techTags}</div>
                        <div class="project-stats mb-3">
                            <span class="me-3"><i class="fas fa-heart text-danger"></i> ${project.likes || 0}</span>
                            <span class="me-3"><i class="fas fa-eye text-primary"></i> ${project.views || 0}</span>
                            <span><i class="fas fa-calendar text-muted"></i> ${this.formatDate(project.createdAt)}</span>
                        </div>
                        <div class="project-links">
                            <a href="project-detail.html?id=${project.id}" class="btn btn-primary btn-sm me-2">
                                <i class="fas fa-eye me-1"></i>查看詳情
                            </a>
                            ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="btn btn-outline-success btn-sm me-2">
                                <i class="fas fa-external-link-alt me-1"></i>實例
                            </a>` : ''}
                            ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="btn btn-outline-dark btn-sm">
                                <i class="fab fa-github me-1"></i>原始碼
                            </a>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `);
    }

    // 設定檢視模式
    setViewMode(mode) {
        this.viewMode = mode;
        $('.view-toggle button').removeClass('active');
        if (mode === 'grid') $('#gridView').addClass('active');
        else $('#listView').addClass('active');

        this.displayProjects();
    }

    updateResultsCount() {
        $('#resultsCount').text(this.filteredProjects.length);
    }

    generatePagination() {
        const pagination = $('#pagination');
        pagination.empty();

        const totalPages = Math.ceil(this.filteredProjects.length / this.projectsPerPage);
        if (totalPages <= 1) return;

        const prevDisabled = this.currentPage === 1 ? 'disabled' : '';
        pagination.append(`
            <li class="page-item ${prevDisabled}">
                <a class="page-link" href="#" data-page="${this.currentPage - 1}">
                    <i class="fas fa-chevron-left"></i>
                </a>
            </li>
        `);

        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(totalPages, this.currentPage + 2);

        if (startPage > 1) {
            pagination.append(`<li class="page-item"><a class="page-link" href="#" data-page="1">1</a></li>`);
            if (startPage > 2) pagination.append(`<li class="page-item disabled"><span class="page-link">...</span></li>`);
        }

        for (let i = startPage; i <= endPage; i++) {
            const activeClass = i === this.currentPage ? 'active' : '';
            pagination.append(`<li class="page-item ${activeClass}"><a class="page-link" href="#" data-page="${i}">${i}</a></li>`);
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) pagination.append(`<li class="page-item disabled"><span class="page-link">...</span></li>`);
            pagination.append(`<li class="page-item"><a class="page-link" href="#" data-page="${totalPages}">${totalPages}</a></li>`);
        }

        const nextDisabled = this.currentPage === totalPages ? 'disabled' : '';
        pagination.append(`
            <li class="page-item ${nextDisabled}">
                <a class="page-link" href="#" data-page="${this.currentPage + 1}">
                    <i class="fas fa-chevron-right"></i>
                </a>
            </li>
        `);
    }

    likeProject(projectId) {
        window.storage.likeProject(projectId);
        this.showToast('點讚成功！', 'success');

        this.allProjects = window.storage.getProjects();
        this.filterAndDisplayProjects();
    }

    shareProject(projectId) {
        const project = window.storage.getProject(projectId);
        if (!project) return;

        const shareData = {
            title: project.title,
            text: project.description,
            url: `${window.location.origin}/project-detail.html?id=${projectId}`
        };

        if (navigator.share) navigator.share(shareData);
        else this.copyToClipboard(shareData.url);
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('連結已複製到剪貼簿', 'success');
        }).catch(() => {
            this.showToast('複製失敗', 'error');
        });
    }

    scrollToTop() {
        $('html, body').animate({ scrollTop: $('.projects-section').offset().top - 100 }, 600);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('zh-TW');
    }

    showToast(message, type = 'info') {
        if (!$('.toast-container').length) $('body').append('<div class="toast-container"></div>');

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
        new bootstrap.Toast(document.getElementById(toastId), { autohide: true, delay: 3000 }).show();
        $(`#${toastId}`).on('hidden.bs.toast', function() { $(this).remove(); });
    }

    resetFilters() {
        this.currentFilter = 'all';
        this.currentSort = 'newest';
        this.currentSearch = '';
        this.currentPage = 1;

        $('#searchInput').val('');
        $('#categoryFilter').val('all');
        $('#sortBy').val('newest');

        this.filterAndDisplayProjects();
    }

    getFilterStats() {
        const categories = {};
        this.allProjects.forEach(project => {
            categories[project.category] = (categories[project.category] || 0) + 1;
        });
        return categories;
    }
}

// 頁面載入時初始化
$(document).ready(() => {
    window.portfolioPage = new PortfolioPage();
});
