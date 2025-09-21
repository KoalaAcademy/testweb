// ===== LOCAL STORAGE MANAGER =====
class StorageManager {
    constructor() {
        this.initializeData();
    }

    // 初始化預設資料
    initializeData() {
        if (!this.getItem('projects')) {
            this.setItem('projects', this.getDefaultProjects());
        }

        if (!this.getItem('profile')) {
            this.setItem('profile', this.getDefaultProfile());
        }

        if (!this.getItem('categories')) {
            this.setItem('categories', this.getDefaultCategories());
        }

        if (!this.getItem('settings')) {
            this.setItem('settings', this.getDefaultSettings());
        }

        if (!this.getItem('analytics')) {
            this.setItem('analytics', this.getDefaultAnalytics());
        }
    }

    // 基本儲存操作
    setItem(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('儲存失敗:', error);
            return false;
        }
    }

    getItem(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('讀取失敗:', error);
            return null;
        }
    }

    removeItem(key) {
        localStorage.removeItem(key);
    }

    clear() {
        localStorage.clear();
    }

    // 預設作品資料
    getDefaultProjects() {
        return [
            {
                id: 'project1',
                title: 'Data Analytics Dashboard',
                description: '企業數據分析儀表板，包含圖表視覺化和報告生成',
                category: 'Data Science',
                images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'],
                technologies: ['Python', 'Django', 'D3.js', 'PostgreSQL'],
                liveUrl: '#',
                githubUrl: '#',
                likes: 28,
                views: 189,
                featured: true,
                createdAt: '2024-03-05',
                content: '企業數據分析儀表板，整合多種數據源，提供即時數據視覺化和報告生成功能。使用 Python 和 Django 作為後端框架，D3.js 實現數據視覺化，PostgreSQL 作為資料庫。'
            },
            {
                id: 'project2',
                title: 'Task Management App',
                description: '現代化任務管理系統，支援多使用者協作和即時通知',
                category: 'Mobile App',
                images: ['https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop'],
                technologies: ['React Native', 'Firebase', 'Redux'],
                liveUrl: '#',
                githubUrl: '#',
                likes: 32,
                views: 256,
                featured: true,
                createdAt: '2024-02-20',
                content: '現代化的任務管理應用程式，支援團隊協作、即時通知、檔案分享等功能。使用 React Native 開發跨平台應用，Firebase 作為後端服務，Redux 管理應用狀態。'
            },
            {
                id: 'project3',
                title: 'E-commerce Platform',
                description: '全功能電商平台，包含購物車、支付整合、訂單管理',
                category: 'Web Development',
                images: ['https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop'],
                technologies: ['React', 'Node.js', 'MongoDB'],
                liveUrl: '#',
                githubUrl: '#',
                likes: 46,
                views: 320,
                featured: true,
                createdAt: '2024-01-15',
                content: '全功能的電子商務平台，具備完整的購物流程、支付整合、庫存管理、訂單追蹤等功能。前端使用 React 構建用戶界面，後端採用 Node.js，MongoDB 作為資料庫。'
            }
        ];
    }

    // 預設個人資料
    getDefaultProfile() {
        return {
            name: '李小美',
            title: 'UI/UX 設計師',
            location: '台北市, 台灣',
            experience: '5+ 年工作經驗',
            email: 'developer@example.com',
            phone: '+886 912 345-678',
            github: 'https://github.com',
            linkedin: 'https://linkedin.com',
            website: 'https://example.com',
            bio: '熱愛設計，專注於使用者體驗設計和視覺介面設計。擁有豐富的網頁設計經驗，深諳設計的每一個細節，讓技術更佳服務人心。',
            skills: [
                { name: 'UI/UX設計', level: 95, category: '設計' },
                { name: '原型設計', level: 92, category: '設計' },
                { name: 'Figma', level: 98, category: '工具' },
                { name: 'Adobe Creative Suite', level: 90, category: '工具' },
                { name: '摸索工具', level: 92, category: '工具' },
                { name: '前端開發', level: 85, category: '技術' }
            ],
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=face'
        };
    }

    // 預設分類
    getDefaultCategories() {
        return [
            { id: 'cat_web', name: 'Web Development', color: '#007bff' },
            { id: 'cat_mobile', name: 'Mobile App', color: '#28a745' },
            { id: 'cat_data', name: 'Data Science', color: '#ffc107' },
             { id: 'cat_data', name: 'AI', color: '#bd07ffff' },
            { id: 'cat_design', name: 'UI/UX Design', color: '#dc3545' }
        ];
    }

    // 預設設定
    getDefaultSettings() {
        return {
            theme: {
                primaryColor: '#007bff',
                backgroundColor: '#ffffff',
                buttonColor: '#007bff',
                font: 'Noto Sans TC',
                layoutTemplate: 'grid',
                darkMode: false
            },
            language: 'zh-TW',
            notifications: true,
            autoSave: true
        };
    }

    // 預設分析資料
    getDefaultAnalytics() {
        return {
            totalViews: 765,
            totalLikes: 106,
            totalProjects: 3,
            totalCategories: 4,
            monthlyViews: [
                { month: '1月', views: 120 },
                { month: '2月', views: 150 },
                { month: '3月', views: 180 },
                { month: '4月', views: 160 },
                { month: '5月', views: 200 },
                { month: '6月', views: 185 }
            ],
            popularProjects: [
                { name: 'E-commerce Platform', views: 320 },
                { name: 'Task Management App', views: 256 },
                { name: 'Data Analytics Dashboard', views: 189 }
            ]
        };
    }

    // 專案相關操作
    getProjects() {
        return this.getItem('projects') || [];
    }

    getProject(id) {
        const projects = this.getProjects();
        return projects.find(project => project.id === id);
    }

    addProject(project) {
        const projects = this.getProjects();
        project.id = 'project' + Date.now();
        project.createdAt = new Date().toISOString().split('T')[0];
        project.likes = 0;
        project.views = 0;
        projects.push(project);
        return this.setItem('projects', projects);
    }

    updateProject(id, updatedData) {
        const projects = this.getProjects();
        const index = projects.findIndex(project => project.id === id);
        if (index !== -1) {
            projects[index] = { ...projects[index], ...updatedData };
            return this.setItem('projects', projects);
        }
        return false;
    }

    deleteProject(id) {
        const projects = this.getProjects();
        const filteredProjects = projects.filter(project => project.id !== id);
        return this.setItem('projects', filteredProjects);
    }

    likeProject(id) {
        const projects = this.getProjects();
        const project = projects.find(p => p.id === id);
        if (project) {
            project.likes = (project.likes || 0) + 1;
            this.setItem('projects', projects);

            // 更新分析資料
            const analytics = this.getItem('analytics');
            analytics.totalLikes = projects.reduce((sum, p) => sum + (p.likes || 0), 0);
            this.setItem('analytics', analytics);
        }
    }

    viewProject(id) {
        const projects = this.getProjects();
        const project = projects.find(p => p.id === id);
        if (project) {
            project.views = (project.views || 0) + 1;
            this.setItem('projects', projects);

            // 更新分析資料
            const analytics = this.getItem('analytics');
            analytics.totalViews = projects.reduce((sum, p) => sum + (p.views || 0), 0);
            this.setItem('analytics', analytics);
        }
    }

    // 個人資料操作
    getProfile() {
        return this.getItem('profile');
    }

    updateProfile(profileData) {
        return this.setItem('profile', profileData);
    }

    // 分類操作
    getCategories() {
        return this.getItem('categories') || [];
    }

    addCategory(category) {
        const categories = this.getCategories();
        category.id = 'cat' + Date.now();
        categories.push(category);
        return this.setItem('categories', categories);
    }

    updateCategory(id, categoryData) {
        const categories = this.getCategories();
        const index = categories.findIndex(cat => cat.id === id);
        if (index !== -1) {
            categories[index] = { ...categories[index], ...categoryData };
            return this.setItem('categories', categories);
        }
        return false;
    }

    deleteCategory(id) {
        const categories = this.getCategories();
        const filteredCategories = categories.filter(cat => cat.id !== id);
        return this.setItem('categories', filteredCategories);
    }

    // 設定操作
    getSettings() {
        return this.getItem('settings');
    }

    updateSettings(settings) {
        return this.setItem('settings', settings);
    }

    // 分析資料操作
    getAnalytics() {
        return this.getItem('analytics');
    }

    updateAnalytics(analytics) {
        return this.setItem('analytics', analytics);
    }

    // 聯絡表單操作
    saveContactMessage(message) {
        const messages = this.getItem('contactMessages') || [];
        message.id = 'msg' + Date.now();
        message.timestamp = new Date().toISOString();
        message.read = false;
        messages.push(message);
        return this.setItem('contactMessages', messages);
    }

    getContactMessages() {
        return this.getItem('contactMessages') || [];
    }

    markMessageAsRead(id) {
        const messages = this.getContactMessages();
        const message = messages.find(msg => msg.id === id);
        if (message) {
            message.read = true;
            this.setItem('contactMessages', messages);
        }
    }

    // 備份和恢復
    exportData() {
        const data = {
            projects: this.getProjects(),
            profile: this.getProfile(),
            categories: this.getCategories(),
            settings: this.getSettings(),
            analytics: this.getAnalytics(),
            contactMessages: this.getContactMessages(),
            exportDate: new Date().toISOString()
        };
        return JSON.stringify(data, null, 2);
    }

    importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);

            if (data.projects) this.setItem('projects', data.projects);
            if (data.profile) this.setItem('profile', data.profile);
            if (data.categories) this.setItem('categories', data.categories);
            if (data.settings) this.setItem('settings', data.settings);
            if (data.analytics) this.setItem('analytics', data.analytics);
            if (data.contactMessages) this.setItem('contactMessages', data.contactMessages);

            return true;
        } catch (error) {
            console.error('匯入失敗:', error);
            return false;
        }
    }
}

// 全域儲存管理器實例
window.storage = new StorageManager();
