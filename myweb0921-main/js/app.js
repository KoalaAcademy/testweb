// ===== MAIN APPLICATION =====
class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadFeaturedProjects();
        this.initAnimations();
        this.initContactForm();
    }

    // 綁定事件
    bindEvents() {
        // 頁面載入完成後的動畫
        $(document).ready(() => {
            this.animateStats();
            this.initScrollAnimations();
        });

        // 導航選單行為
        $('.navbar-nav .nav-link').on('click', function() {
            $('.navbar-nav .nav-link').removeClass('active');
            $(this).addClass('active');
        });

        // 平滑滾動
        $('a[href^="#"]').on('click', function(e) {
            e.preventDefault();
            const target = $(this.getAttribute('href'));
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 100
                }, 1000);
            }
        });

        // 響應式導航
        $(window).on('scroll', () => {
            this.handleNavbarScroll();
        });
    }

    // 載入精選作品
    loadFeaturedProjects() {
        const projects = window.storage.getProjects();
        const featuredProjects = projects.filter(project => project.featured);

        const container = $('#featuredProjects');
        container.empty();

        featuredProjects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            container.append(projectCard);
        });
    }

    // 建立作品卡片
    createProjectCard(project) {
        const techTags = project.technologies.map(tech =>
            `<span class="tech-tag">${tech}</span>`
        ).join('');

        return $(`
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="project-card">
                    <div class="project-image">
                        <img src="${project.images[0]}" alt="${project.title}">
                        <span class="project-category">${project.category}</span>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="project-tech">
                            ${techTags}
                        </div>
                        <div class="project-stats">
                            <span><i class="fas fa-heart"></i> ${project.likes || 0}</span>
                            <span><i class="fas fa-eye"></i> ${project.views || 0}</span>
                        </div>
                        <div class="project-links">
                            <a href="project-detail.html?id=${project.id}" class="btn btn-primary btn-sm">
                                查看詳情
                            </a>
                            <button class="btn btn-outline-primary btn-sm" onclick="app.likeProject('${project.id}')">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `);
    }

    // 點讚功能
    likeProject(projectId) {
        window.storage.likeProject(projectId);
        this.showToast('點讚成功！', 'success');
        this.loadFeaturedProjects(); // 重新載入以更新數據
    }

    // 統計數字動畫
    animateStats() {
        const analytics = window.storage.getAnalytics();

        $('.stat-number').each(function() {
            const $this = $(this);
            const countTo = parseInt($this.attr('data-count'));

            $({ countNum: 0 }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }

    // 滾動動畫
    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-on-scroll');
                }
            });
        }, {
            threshold: 0.1
        });

        // 觀察需要動畫的元素
        document.querySelectorAll('.project-card, .stat-card').forEach(el => {
            observer.observe(el);
        });
    }

    // 導航欄滾動效果
    handleNavbarScroll() {
        const navbar = $('.navbar');
        if ($(window).scrollTop() > 50) {
            navbar.addClass('navbar-scrolled');
        } else {
            navbar.removeClass('navbar-scrolled');
        }
    }

    // 初始化動畫
    initAnimations() {
        // 為元素添加動畫延遲
        $('.project-card').each(function(index) {
            $(this).css('animation-delay', `${index * 0.2}s`);
        });

        $('.stat-card').each(function(index) {
            $(this).css('animation-delay', `${index * 0.1}s`);
        });
    }

    // 聯絡表單
    initContactForm() {
        $('#contactForm').on('submit', (e) => {
            e.preventDefault();
            this.handleContactForm();
        });
    }

    handleContactForm() {
        const form = $('#contactForm');
        const formData = {
            name: $('#name').val(),
            email: $('#email').val(),
            subject: $('#subject').val(),
            message: $('#message').val()
        };

        // 驗證
        if (!formData.name || !formData.email || !formData.message) {
            this.showToast('請填寫必填欄位', 'error');
            return;
        }

        if (!this.isValidEmail(formData.email)) {
            this.showToast('請輸入有效的電子郵件地址', 'error');
            return;
        }

        // 顯示載入狀態
        const submitBtn = form.find('button[type="submit"]');
        const originalText = submitBtn.html();
        submitBtn.html('<span class="spinner"></span>發送中...').prop('disabled', true);

        // 模擬發送（實際應用中會發送到伺服器）
        setTimeout(() => {
            // 儲存到本地
            window.storage.saveContactMessage(formData);

            // 重置表單
            form[0].reset();

            // 恢復按鈕狀態
            submitBtn.html(originalText).prop('disabled', false);

            // 顯示成功訊息
            this.showToast('訊息發送成功！我會盡快回覆您。', 'success');
        }, 2000);
    }

    // 電子郵件驗證
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Toast 通知
    showToast(message, type = 'info') {
        // 建立 toast 容器（如果不存在）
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
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        `);

        $('.toast-container').append(toast);

        // 使用 Bootstrap 的 Toast
        const bsToast = new bootstrap.Toast(document.getElementById(toastId), {
            autohide: true,
            delay: 5000
        });
        bsToast.show();

        // 移除已隱藏的 toast
        $(`#${toastId}`).on('hidden.bs.toast', function() {
            $(this).remove();
        });
    }

    // 語言切換
    changeLanguage(lang) {
        const settings = window.storage.getSettings();
        settings.language = lang;
        window.storage.updateSettings(settings);

        this.showToast(`語言已切換為 ${lang === 'zh-TW' ? '繁體中文' : 'English'}`, 'success');

        // 這裡可以實現實際的語言切換邏輯
        // 在實際應用中，會重新載入頁面內容或使用國際化庫
    }

    // 主題切換
    toggleTheme() {
        const settings = window.storage.getSettings();
        settings.theme.darkMode = !settings.theme.darkMode;
        window.storage.updateSettings(settings);

        if (settings.theme.darkMode) {
            $('body').addClass('dark-mode');
        } else {
            $('body').removeClass('dark-mode');
        }

        this.showToast(`已切換為${settings.theme.darkMode ? '深色' : '淺色'}主題`, 'success');
    }

    // 搜尋功能
    searchProjects(query) {
        const projects = window.storage.getProjects();
        return projects.filter(project =>
            project.title.toLowerCase().includes(query.toLowerCase()) ||
            project.description.toLowerCase().includes(query.toLowerCase()) ||
            project.technologies.some(tech => tech.toLowerCase().includes(query.toLowerCase()))
        );
    }

    // 按分類篩選
    filterProjectsByCategory(category) {
        const projects = window.storage.getProjects();
        if (category === 'all') {
            return projects;
        }
        return projects.filter(project => project.category === category);
    }

    // 獲取熱門專案
    getPopularProjects(limit = 6) {
        const projects = window.storage.getProjects();
        return projects
            .sort((a, b) => (b.views || 0) - (a.views || 0))
            .slice(0, limit);
    }

    // 獲取最新專案
    getRecentProjects(limit = 6) {
        const projects = window.storage.getProjects();
        return projects
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, limit);
    }

    // 載入頁面時的進度條
    showLoading() {
        $('body').addClass('loading');
    }

    hideLoading() {
        $('body').removeClass('loading');
    }

    // 圖片懶加載
    initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // 複製到剪貼簿
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('已複製到剪貼簿', 'success');
        }).catch(() => {
            this.showToast('複製失敗', 'error');
        });
    }

    // 分享功能
    shareProject(projectId) {
        const project = window.storage.getProject(projectId);
        if (project) {
            const shareData = {
                title: project.title,
                text: project.description,
                url: `${window.location.origin}/project-detail.html?id=${projectId}`
            };

            if (navigator.share) {
                navigator.share(shareData);
            } else {
                this.copyToClipboard(shareData.url);
            }
        }
    }
}

// 全域函數
function changeLanguage(lang) {
    window.app.changeLanguage(lang);
}

// 初始化應用程式
$(document).ready(() => {
    window.app = new PortfolioApp();
});

// 視窗載入完成後隱藏載入畫面
$(window).on('load', () => {
    setTimeout(() => {
        $('.loading-screen').fadeOut();
    }, 500);
});
