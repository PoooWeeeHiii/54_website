// 音乐控制功能
let isMuted = false;
let bgMusic = null;
let musicInitialized = false;

// 全局测试变量 - 立即输出
console.log('🎯🎯🎯 script.js 已加载 🎯🎯🎯');
window.scriptLoaded = true;
console.log('window.scriptLoaded:', window.scriptLoaded);

// 立即检查并输出关键函数
console.log('navigateTo 函数存在:', typeof navigateTo !== 'undefined');
console.log('toggleMusic 函数存在:', typeof toggleMusic !== 'undefined');

// ========== 探索按钮处理函数 ==========
window.handleExplore = function() {
    console.log('========== 探索按钮被点击 ==========');

    const currentPage = document.getElementById('homepage');
    const targetPage = document.getElementById('home');
    const navbar = document.querySelector('.navbar');

    console.log('当前页面:', currentPage ? '存在' : '不存在');
    console.log('目标页面:', targetPage ? '存在' : '不存在');

    if (!currentPage || !targetPage) {
        console.error('找不到页面元素');
        alert('错误：找不到页面元素');
        return;
    }

    // 添加消融动画
    console.log('添加消融动画...');
    currentPage.classList.add('fading-out');
    targetPage.classList.add('fading-in');
    targetPage.classList.add('active');

    // 800ms后清理
    setTimeout(function() {
        console.log('清理动画类...');
        currentPage.classList.remove('active', 'fading-out');
        targetPage.classList.remove('fading-in');

        // 显示导航栏
        if (navbar) {
            navbar.style.display = 'block';
            console.log('导航栏已显示');
        }

        // 滚动到顶部
        window.scrollTo(0, 0);
        console.log('========== 导航完成 ==========');
    }, 800);
};

function initMusic() {
    if (musicInitialized) return;

    bgMusic = document.getElementById('bgMusic');

    if (!bgMusic) {
        console.warn('未找到音频元素');
        return false;
    }

    console.log('音频元素找到，检查文件...');
    console.log('MP3 源:', bgMusic.querySelector('source[type="audio/mpeg"]')?.src);
    console.log('OGG 源:', bgMusic.querySelector('source[type="audio/ogg"]')?.src);

    // 设置音量为 0.3（30%），避免音量过大
    bgMusic.volume = 0.3;

    // 添加事件监听
    bgMusic.addEventListener('loadstart', () => console.log('开始加载音频...'));
    bgMusic.addEventListener('canplay', () => console.log('音频可以播放了'));
    bgMusic.addEventListener('error', (e) => {
        console.error('音频加载错误:', e);
        console.error('错误详情:', bgMusic.error);
        const musicIcon = document.getElementById('musicIcon');
        if (musicIcon) {
            musicIcon.style.opacity = '0.3';
            musicIcon.title = '音乐文件加载失败';
        }
    });

    // 监听播放结束，自动循环
    bgMusic.addEventListener('ended', () => {
        console.log('音频播放结束，重新播放');
        bgMusic.currentTime = 0;
        bgMusic.play().catch(error => {
            console.log('自动播放失败，可能需要用户交互');
        });
    });

    musicInitialized = true;
    return true;
}

function toggleMusic() {
    // 初始化音频（如果还没有初始化）
    if (!musicInitialized) {
        const success = initMusic();
        if (!success) {
            alert('未找到背景音乐元素，请检查HTML中是否有 <audio id="bgMusic"> 标签');
            return;
        }
    }

    const musicIcon = document.getElementById('musicIcon');

    if (isMuted) {
        // 取消静音，播放音乐
        bgMusic.volume = 0.3; // 设置为30%音量

        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicIcon.textContent = '🔊';
                musicIcon.title = '点击静音';
                musicIcon.classList.add('playing');
                isMuted = false;
                console.log('音乐播放成功');
            }).catch(error => {
                console.error('音频播放失败:', error);
                // 如果播放失败，也取消静音状态
                musicIcon.textContent = '🔊';
                musicIcon.title = '点击静音';
                musicIcon.classList.remove('playing');
                isMuted = false;
            });
        } else {
            musicIcon.textContent = '🔊';
            musicIcon.title = '点击静音';
            musicIcon.classList.add('playing');
            isMuted = false;
        }
    } else {
        // 静音
        bgMusic.volume = 0; // 完全静音
        musicIcon.textContent = '🔇';
        musicIcon.title = '点击播放';
        musicIcon.classList.remove('playing');
        isMuted = true;
        console.log('音乐已静音');
    }
}

// 页面导航功能
function navigateTo(pageId) {
    console.log('==== 导航开始 ====');
    console.log('目标页面ID:', pageId);
    console.log('函数调用者:', navigateTo.caller);

    const currentPage = document.querySelector('.page.active');
    const targetPage = document.getElementById(pageId);

    console.log('当前页面:', currentPage ? currentPage.id : '未找到');
    console.log('目标页面:', targetPage ? targetPage.id : '未找到');

    if (!currentPage) {
        console.error('❌ 找不到当前活动页面');
        alert('导航错误：找不到当前页面');
        return;
    }

    if (!targetPage) {
        console.error('❌ 找不到目标页面:', pageId);
        alert('导航错误：找不到目标页面 ' + pageId);
        return;
    }

    // 如果目标页面就是当前页面，不做任何操作
    if (targetPage === currentPage) {
        console.log('目标页面与当前页面相同，无需切换');
        return;
    }

    // 如果是首页，添加消融效果
    if (currentPage.id === 'homepage') {
        console.log('从首页导航，添加消融动画');
        alert('开始导航到首页界面');

        // 添加消融动画类
        currentPage.classList.add('fading-out');
        console.log('已添加 fading-out 类到当前页面');

        // 显示目标页面（添加fading-in类以实现淡入效果）
        targetPage.classList.add('fading-in');
        targetPage.classList.add('active');
        console.log('已添加 fading-in 和 active 类到目标页面');

        // 动画完成后清理类（缩短延迟时间以提供更快响应）
        setTimeout(() => {
            console.log('消融动画完成，清理类');
            currentPage.classList.remove('active', 'fading-out');
            targetPage.classList.remove('fading-in');
            console.log('页面切换完成');
        }, 800);
    } else {
        // 非首页之间切换，直接切换
        console.log('非首页之间切换');
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
            page.classList.remove('active');
        });

        // 显示目标页面
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }

    // 如果是首页（初始页），隐藏导航栏；否则显示导航栏
    const navbar = document.querySelector('.navbar');
    console.log('导航栏显示状态:', pageId === 'homepage' ? '隐藏' : '显示');
    if (pageId === 'homepage') {
        if (navbar) {
            navbar.style.display = 'none';
        }
    } else {
        if (navbar) {
            navbar.style.display = 'block';
        }
    }

    // 如果离开首页，静音音乐
    if (pageId !== 'home' && pageId !== 'homepage') {
        console.log('离开首页，静音音乐');
        if (bgMusic && !isMuted) {
            bgMusic.volume = 0; // 静音而不是暂停
            const musicIcon = document.getElementById('musicIcon');
            if (musicIcon) {
                musicIcon.textContent = '🔇';
                musicIcon.title = '点击播放';
                musicIcon.classList.remove('playing');
            }
            isMuted = true;
        }
    }

    // 滚动到页面顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
    console.log('==== 导航完成 ====');
}

// 获取当前页面的ID，用于高亮导航栏
function getCurrentPageId() {
    const activePage = document.querySelector('.page.active');
    return activePage ? activePage.id : '';
}

// 更新导航栏高亮状态
function updateNavbarActiveState(pageId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('current');
    });

    // 根据页面ID设置当前项
    let activeText = '';
    if (pageId === 'home' || pageId === 'homepage') {
        activeText = '首页';
    } else if (pageId === 'overview' || pageId === 'overview-gaikuang' || pageId === 'overview-history' || pageId === 'overview-value') {
        activeText = '五四大街总览';
    } else if (pageId === 'culture' || pageId === 'section-revolution' || pageId === 'section-people' || pageId === 'section-artifacts') {
        activeText = '五四大街文化';
    } else if (pageId === 'contemporary' || pageId === 'section-map' || pageId === 'section-civic' || pageId === 'section-images' || pageId === 'section-business') {
        activeText = '当代大街';
    } else if (pageId === 'protection' || pageId === 'section-protection-policy' || pageId === 'section-academic-research') {
        activeText = '大街保护';
    } else if (pageId === 'overview-gaikuang') {
        activeText = '大街概况';
    } else if (pageId === 'overview-history') {
        activeText = '大街历史';
    } else if (pageId === 'overview-value') {
        activeText = '大街价值';
    }

    // 找到对应的导航项并高亮
    navLinks.forEach(link => {
        if (link.textContent.trim() === activeText) {
            link.classList.add('current');
            link.closest('.nav-item').classList.add('active');
        }
    });
}

// 在页面切换后更新导航栏状态
// 注：这个功能已合并到地图初始化的navigateTo覆盖中（第698-717行）

// ========== 侧边栏滚动导航功能 ==========
// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化侧边栏导航
    initSidebarNav();
});

// 初始化侧边栏导航
function initSidebarNav() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    // 为每个侧边栏链接添加点击事件
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // 平滑滚动到目标区域
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // 更新活跃状态
                updateActiveSection(targetId);
            }
        });
    });

    // 监听滚动事件，更新侧边栏高亮状态
    window.addEventListener('scroll', function() {
        updateActiveSectionOnScroll();
    });

    // 初始化时更新一次高亮状态
    updateActiveSectionOnScroll();
}

// 根据滚动位置更新活跃的侧边栏项
function updateActiveSectionOnScroll() {
    const sections = document.querySelectorAll('.content-section');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    let currentSectionId = '';

    // 找到当前视口中的第一个section
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= (sectionTop - 150)) {
            currentSectionId = section.getAttribute('id');
        }
    });

    // 如果没有找到，默认为第一个section
    if (!currentSectionId && sections.length > 0) {
        currentSectionId = sections[0].getAttribute('id');
    }

    updateActiveSection(currentSectionId);
}

// 更新侧边栏的活跃状态
function updateActiveSection(activeId) {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    sidebarLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${activeId}`) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== 页面开始初始化 ===');
    console.log('当前时间:', new Date().toISOString());

    // 默认显示首页
    const homepage = document.getElementById('homepage');
    const homePage = document.getElementById('home');
    const overviewPage = document.getElementById('overview');
    const exploreBtn = document.getElementById('explore-btn');

    console.log('homepage 元素:', homepage ? '存在' : '不存在');
    console.log('home 元素:', homePage ? '存在' : '不存在');
    console.log('overview 元素:', overviewPage ? '存在' : '不存在');
    console.log('explore-btn 元素:', exploreBtn ? '存在' : '不存在');
    console.log('navigateTo 函数:', typeof navigateTo !== 'undefined' ? '已定义' : '未定义');

    if (homepage) {
        if (!homepage.classList.contains('active')) {
            homepage.classList.add('active');
            console.log('✓ homepage 已添加 active 类');
        } else {
            console.log('✓ homepage 已有 active 类');
        }
    }

    // 初始隐藏导航栏
    const navbar = document.querySelector('.navbar');
    console.log('navbar 元素:', navbar ? '存在' : '不存在');
    if (navbar) {
        navbar.style.display = 'none';
        console.log('✓ navbar 已隐藏');
    }

    // 测试按钮点击
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(e) {
            console.log('✓✓✓ 探索按钮被点击（事件监听器）✓✓✓');
            console.log('事件对象:', e);
            console.log('事件类型:', e.type);
            console.log('点击时间:', new Date().toISOString());
            console.log('开始导航到 home 页面...');

            // 阻止默认行为
            e.preventDefault();

            // 执行导航
            try {
                navigateTo('home');
                console.log('navigateTo 调用成功');
            } catch(error) {
                console.error('navigateTo 调用失败:', error);
                alert('导航失败: ' + error.message);
            }
        });
        console.log('✓ 探索按钮事件监听器已添加');
    } else {
        console.error('❌ 探索按钮未找到！');
    }

    // 预初始化音乐元素（不加载）
    const music = document.getElementById('bgMusic');
    if (music) {
        music.addEventListener('error', function() {
            console.error('音乐文件加载失败');
            const musicIcon = document.getElementById('musicIcon');
            if (musicIcon) {
                musicIcon.style.opacity = '0.3';
                musicIcon.title = '音乐文件加载失败';
            }
        });
    }

    // 检查音乐控制按钮
    const musicControl = document.querySelector('.music-control');
    if (musicControl) {
        console.log('✅ 音乐控制按钮已加载，位于页面右上角');
        console.log('按钮尺寸:', musicControl.offsetWidth, 'x', musicControl.offsetHeight);
        console.log('Z-Index:', getComputedStyle(musicControl).zIndex);
    } else {
        console.error('❌ 音乐控制按钮未找到');
    }

    console.log('页面初始化完成');

    // 初始化口述史按钮
    initOralHistoryButtons();
});

// 添加音乐控制按钮点击调试
document.addEventListener('click', function(e) {
    if (e.target.closest('.music-control')) {
        console.log('🎵 音乐控制按钮被点击');
    }
}, true);

// ========== 当代大街 - Google Maps 和 Street View 地图功能 ==========
let map;
let panorama;
let markers = {};
let landmarkStreetViewStatus = {}; // 存储每个地标的街景数据状态

const landmarks = {
    'pku-red-building': {
        name: '北京大学红楼',
        position: { lat: 39.924895213591704, lng: 116.4053147026624 },
        description: '五四运动的发源地，建于1918年的重要历史建筑',
        streetViewPosition: { lat: 39.924895213591704, lng: 116.4053147026624 },
        panoramaUrl: 'https://www.720yun.com/t/c7vkb9f9gpq?scene_id=89468891'
    },
    'imperial-city-park': {
        name: '皇城根遗址公园',
        position: { lat: 39.92451136854269, lng: 116.40632609976106 },
        description: '依托明清皇城东城墙遗址而建的城市公园',
        streetViewPosition: { lat: 39.92451136854269, lng: 116.40632609976106 }
    },
    'national-art-museum': {
        name: '中国美术馆',
        position: { lat: 39.925520523380406, lng: 116.40901615091728 },
        description: '国家级艺术殿堂，展示中国近现代艺术作品',
        streetViewPosition: { lat: 39.925520523380406, lng: 116.40901615091728 }
    },
    'wusi-street': {
        name: '五四大街',
        position: { lat: 39.924426227524016, lng: 116.40659143402051 },
        description: '五四大街主街，连接历史与现代的文化大道',
        streetViewPosition: { lat: 39.924426227524016, lng: 116.40659143402051 }
    },
    'yinxiang-hutong': {
        name: '银匣胡同',
        position: { lat: 39.92244469165694, lng: 116.40567215850261 },
        description: '传统胡同街区，保留老北京风情',
        streetViewPosition: { lat: 39.92244469165694, lng: 116.40567215850261 }
    },
    'shatan-south': {
        name: '沙滩南巷',
        position: { lat: 39.923973891681605, lng: 116.40515578232402 },
        description: '历史悠久的街巷，见证时代变迁',
        streetViewPosition: { lat: 39.923973891681605, lng: 116.40515578232402 }
    }
};

// 检查地标的街景数据可用性
function checkStreetViewAvailability(landmarkId, callback) {
    const landmark = landmarks[landmarkId];
    if (!landmark || typeof google === 'undefined') {
        callback(false);
        return;
    }

    const streetViewService = new google.maps.StreetViewService();
    const location = new google.maps.LatLng(
        landmark.streetViewPosition.lat,
        landmark.streetViewPosition.lng
    );

    // 检查100米范围内的街景数据
    streetViewService.getPanorama({
        location: location,
        radius: 100,
        source: google.maps.StreetViewSource.DEFAULT
    }, (data, status) => {
        const hasStreetView = (status === google.maps.StreetViewStatus.OK && data !== null);
        landmarkStreetViewStatus[landmarkId] = hasStreetView;

        if (hasStreetView) {
            console.log(`✅ ${landmark.name}: 街景数据可用`);
        } else {
            console.log(`❌ ${landmark.name}: 暂无街景数据`);
        }

        callback(hasStreetView, data);
    });
}

// Google Maps API 回调函数
function initMap() {
    if (typeof google === 'undefined') {
        console.error('Google Maps API 未加载，请检查 API Key 是否正确');
        return;
    }

    // 创建地图
    map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: 39.924426227524016, lng: 116.40659143402051 },
        zoom: 17,
        mapTypeId: 'roadmap',
        styles: [
            {
                "featureType": "all",
                "elementType": "all",
                "stylers": [
                    {
                        "saturation": -100
                    },
                    {
                        "lightness": 50
                    }
                ]
            }
        ]
    });

    // 创建街景全景图
    panorama = new google.maps.StreetViewPanorama(
        document.getElementById('pano'),
        {
            position: { lat: 39.924426227524016, lng: 116.40659143402051 },
            pov: { heading: 0, pitch: 0 },
            visible: false
        }
    );

    // 将街景绑定到地图
    map.setStreetView(panorama);

    // 添加所有地标标记并检查街景数据
    Object.keys(landmarks).forEach(landmarkId => {
        createMarker(landmarkId);
    });

    // 等待所有地标街景检查完成后，输出总结并更新按钮状态
    setTimeout(() => {
        console.log('\n========== 街景数据检查结果 ==========');
        let availableCount = 0;
        let unavailableCount = 0;

        Object.keys(landmarks).forEach(landmarkId => {
            const landmark = landmarks[landmarkId];
            const hasStreetView = landmarkStreetViewStatus[landmarkId];

            if (hasStreetView === true) {
                availableCount++;
            } else if (hasStreetView === false) {
                unavailableCount++;
            }

            // 更新地标按钮状态
            updateLandmarkButtonStatus(landmarkId);
        });

        console.log(`✅ 有街景数据的地标: ${availableCount} 个`);
        console.log(`❌ 无街景数据的地标: ${unavailableCount} 个`);
        console.log('====================================\n');
    }, 3000);

    console.log('Google 地图初始化完成');
}

// 创建地标标记
function createMarker(landmarkId) {
    const landmark = landmarks[landmarkId];

    const marker = new google.maps.Marker({
        position: landmark.position,
        map: map,
        title: landmark.name,
        animation: google.maps.Animation.DROP,
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: '#9C3B3B',
            fillOpacity: 1,
            strokeColor: '#FFFFFF',
            strokeWeight: 2
        }
    });

    // 检查街景数据可用性并动态创建信息窗口
    checkStreetViewAvailability(landmarkId, (hasStreetView, streetViewData) => {
        const infoWindowContent = hasStreetView ? `
            <div style="padding: 10px; min-width: 250px;">
                <h3 style="margin: 0 0 10px 0; color: #7A2222; font-size: 16px;">${landmark.name}</h3>
                <p style="margin: 0 0 12px 0; color: #555; font-size: 14px; line-height: 1.6;">${landmark.description}</p>
                <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #eee;">
                    <p style="margin: 0 0 8px 0; color: #28a745; font-size: 13px; font-weight: 500;">✅ 该位置有街景数据</p>
                    <button onclick="openStreetViewForLandmark('${landmarkId}')" style="display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #9C3B3B 0%, #7A2222 100%); color: white; text-decoration: none; border-radius: 4px; font-size: 14px; border: none; cursor: pointer; box-shadow: 0 2px 6px rgba(156, 59, 59, 0.3); transition: all 0.3s ease;">
                        📍 查看360°全景街景
                    </button>
                </div>
            </div>
        ` : `
            <div style="padding: 10px; min-width: 250px;">
                <h3 style="margin: 0 0 10px 0; color: #7A2222; font-size: 16px;">${landmark.name}</h3>
                <p style="margin: 0 0 12px 0; color: #555; font-size: 14px; line-height: 1.6;">${landmark.description}</p>
                <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #eee;">
                    <p style="margin: 0 0 8px 0; color: #dc3545; font-size: 13px; font-weight: 500;">❌ 该位置暂无街景数据</p>
                    <p style="margin: 0; color: #888; font-size: 12px; line-height: 1.6;">
                        Google Maps 街景可能尚未覆盖此区域，您可以查看地图了解地理位置。
                    </p>
                </div>
            </div>
        `;

        const infoWindow = new google.maps.InfoWindow({
            content: infoWindowContent,
            maxWidth: 300
        });

        // 点击标记时
        marker.addListener('click', function() {
            // 关闭其他信息窗口
            Object.values(markers).forEach(m => {
                if (m.infoWindow && m.infoWindow !== infoWindow) {
                    m.infoWindow.close();
                }
            });

            // 打开当前信息窗口
            infoWindow.open(map, marker);
        });

        // 存储标记和信息窗口
        markers[landmarkId] = { marker, infoWindow };
    });
}

// 聚焦到指定地标
function focusOnLandmark(landmarkId) {
    const landmark = landmarks[landmarkId];
    if (!landmark) return;

    // 确保显示地图视图
    toggleToMapView();

    // 聚焦地图
    map.setCenter(landmark.position);
    map.setZoom(18);

    // 动画效果
    const markerObj = markers[landmarkId];
    if (markerObj && markerObj.marker) {
        markerObj.marker.setAnimation(google.maps.Animation.BOUNCE);
        setTimeout(() => {
            markerObj.marker.setAnimation(null);
        }, 2000);
    }

    // 打开信息窗口（延迟等待信息窗口创建）
    setTimeout(() => {
        if (markerObj && markerObj.infoWindow) {
            markerObj.infoWindow.open(map, markerObj.marker);
        }
    }, 100);

    // 更新按钮状态
    updateLandmarkButtonStatus(landmarkId);
}

// 更新地标按钮状态
function updateLandmarkButtonStatus(landmarkId) {
    const buttons = document.querySelectorAll('.landmark-btn');
    buttons.forEach(btn => {
        const onclick = btn.getAttribute('onclick');
        if (onclick && onclick.includes(landmarkId)) {
            const hasStreetView = landmarkStreetViewStatus[landmarkId];

            // 统一所有地标按钮的颜色，不区分标识
            if (hasStreetView === true || hasStreetView === false) {
                btn.style.background = 'linear-gradient(135deg, #FAF7F5 0%, #F8F2E6 100%)';
                btn.style.borderColor = '#E8D4C8';
            }
        }
    });
}

// 打开街景视图
function openStreetViewForLandmark(landmarkId) {
    const landmark = landmarks[landmarkId];
    if (!landmark) return;

    // 如果是北京大学红楼且有全景链接，直接打开
    if (landmarkId === 'pku-red-building' && landmark.panoramaUrl) {
        window.open(landmark.panoramaUrl, '_blank');
        console.log(`${landmark.name}: 打开720全景链接`);
        return;
    }

    // 检查是否有街景数据
    if (landmarkStreetViewStatus[landmarkId] === false) {
        // 无街景数据，跳转到 Google Maps 查看街景
        const googleStreetViewUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${landmark.streetViewPosition.lat},${landmark.streetViewPosition.lng}`;

        const userConfirmed = confirm(
            `${landmark.name}\n\n该位置暂无街景数据。\n\n是否跳转到 Google Maps 查看该位置的地图？`
        );

        if (userConfirmed) {
            window.open(googleStreetViewUrl, '_blank');
        }

        console.log(`${landmark.name}: 无街景数据，跳转到 Google Maps`);
        return;
    }

    // 设置街景位置
    const streetViewPosition = new google.maps.LatLng(
        landmark.streetViewPosition.lat,
        landmark.streetViewPosition.lng
    );

    // 尝试在该位置打开街景
    const streetViewService = new google.maps.StreetViewService();

    streetViewService.getPanorama({ location: streetViewPosition, radius: 50 }, (data, status) => {
        if (status === 'OK' && data !== null) {
            // 找到街景，显示街景
            panorama.setPosition(data.location.latLng);
            panorama.setVisible(true);
            panorama.setPov({
                heading: 0,
                pitch: 0
            });

            // 显示街景容器
            document.getElementById('pano').style.display = 'block';
            document.getElementById('map').style.display = 'none';

            console.log(`${landmark.name}: 街景加载成功`);
        } else {
            // 没有找到街景，使用 Google Maps Street View 跳转
            const googleStreetViewUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${landmark.streetViewPosition.lat},${landmark.streetViewPosition.lng}`;

            if (confirm(`${landmark.name}\n\n该位置暂无街景数据，是否跳转到 Google Maps 查看街景？`)) {
                window.open(googleStreetViewUrl, '_blank');
            }

            console.log(`${landmark.name}: 街景数据不可用`);
        }
    });
}

// 切换回地图视图
function toggleToMapView() {
    document.getElementById('map').style.display = 'block';
    document.getElementById('pano').style.display = 'none';
    panorama.setVisible(false);
}

// 如果页面加载时地图容器可见，初始化地图
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否需要加载地图
    if (document.getElementById('map')) {
        console.log('检测到地图容器');

        // 覆盖navigateTo函数，添加地图初始化和导航栏高亮功能
        const originalNavigateTo = window.navigateTo;
        window.navigateTo = function(pageId) {
            originalNavigateTo(pageId);

            // 更新导航栏高亮状态
            setTimeout(() => {
                updateNavbarActiveState(pageId);
            }, 100);

            // 如果导航到当代大街页面，初始化地图
            if (pageId === 'contemporary') {
                setTimeout(() => {
                    if (!map && typeof google !== 'undefined') {
                        initMap();
                    } else if (map) {
                        // 如果地图已存在，重新调整大小
                        google.maps.event.trigger(map, 'resize');
                    }
                }, 300);
            }
        };
    }
});

// ========== 口述史功能 ==========
// 口述史数据
const oralHistoryData = {
    1: {
        name: '李奶奶',
        age: '78岁',
        location: '北大红楼对面求是杂志社附近',
        audioSrc: '当代大街/口述史/口述史-01-李奶奶/20251203.m4a',
        text: `受访者基本信息
姓名：李奶奶
年龄：78岁
在五四大街及周边胡同居住时长：从小在北京长大，现居住房屋约10年，长期生活在五四大街及周边
现居住地址：北大红楼对面求是杂志社附近
访谈日期：2025年12月3日
访谈地点：沙滩南巷巷口

访谈问题及受访者回答

Q：您从小在北京长大，长期生活在五四大街及周边，能和我们说说年轻时这儿的街道、店铺和环境，跟现在比有哪些不一样的地方吗？
A：房子在这十年左右了，孩子一直在这住。原来这以前都是小门帘，都是卖鞋的呀、洗澡堂的、卖毛线的，现在这边修的挺那什么的了，是这几年才开始。这些全是新的，现在这边盖的全是新盖的，最早应该是从文化大革命之后新盖的。皇城根原来也是乱七八糟的，脏了吧唧的。这不是修的吗？挺好的，现在修的。那街心公园多好啊。以前都是挺乱的，挺脏的。小时候老的城墙，全都给拆了，就留这么一小块了，留着纪念了。那些老的东西都给毁了，真是可惜。

Q：小时候或者年轻的时候，您在这周边常做些什么？有没有什么印象特别深的事儿，比如玩耍的场景、和家人邻居的经历之类的？
A：我们小时候印象深的就是一家子几口人，挣钱也不多，但是生活真的挺有乐趣的。小时候没有别的玩具，我们就玩丢手绢、找朋友。我爱人就是从小我们就一块长大的，出来就玩这些游戏，一直长大了，结婚了......我们在前门住过，前门那城墙高着呢，里头可宽了，我们能上去，上面种了好多庄稼地，谁愿意种谁种，我们小孩就上那玩放风筝啊，还有小火车，从家里拿点劈柴，给他点劈柴，换玩一次小火车可好玩着呢。

Q：咱们五四大街是有历史意义的街道，您那时候了解它的一些历史背景吗？住在这儿，有没有觉得和住其他地方相比，有什么不一样的氛围？
A：北大红楼以前能让进去，过去老的革命先辈在这开会，都是在这里头，现在整的比较正规了。这条街老北京的情景还是比较多的，这块住的地方叫皇城里，是北京最中心的地儿。解放以前，凡是70多岁以上的、在皇宫里做过事情的人才能在这住，一般人住不了，不让住。二环里就算够好了，这是城里的核心地带。

Q：这些年城市发展，五四大街的建筑、环境、来往的人都有不少变化。您觉得这些变化里，最让您怀念的是什么？又有哪些变化让您觉得生活更方便了？
A：想念以前的老城墙、前门的玩耍场景，那些老物件、老建筑都没了，挺可惜的。现在街道、皇城根都修好了，街心公园也挺好的，环境比以前强多了，这是让人觉得好的变化。现在五四大街秋天的落叶挺美的，前段时间成了打卡网红地，两边马路都挤不开人，但我们老在这住也觉得没什么。

Q：家里有没有保留着和五四大街有关的老物件，比如老照片、以前用的东西？
A：我（现在）真没有老照片了，以前有两张，我表弟是中央美院的，他给要走了，国子巷地铁里他都给镶在那儿了，还有那老的东西、老物件就都给他了。

Q：如果让您跟现在的年轻人讲讲五四大街以前的样子，您最想让他们知道什么，或者记住什么特点？
A：别的也没啥的，希望年轻人要好好珍惜当前的幸福生活。

团队与受访者李奶奶（图中右2）在沙滩南巷巷口合影

访谈备注
1. 受访者精神状态好，穿着时尚，言谈间充满对过往生活的怀念，提到老建筑被拆时流露惋惜之情，回忆童年游戏和与爱人的相识经历时面带幸福笑容。
2. 五四大街如今成为网红打卡地，游客众多，李奶奶提到旅游季人多较乱，影响居民日常出行，且部分游客卫生习惯欠佳。
3. 李奶奶从小在北京核心区域生活，见证了五四大街及周边从皇城禁地到居民生活区、从老旧杂乱到修缮整治的变迁，对区域历史背景和地理格局有清晰认知。
4. 受访者同意授权访谈语录、侧面影像用于项目网站制作，并配合合影。`
    },
    2: {
        name: '罗爷爷',
        age: '61岁',
        location: '沙滩南巷',
        audioSrc: '当代大街/口述史/口述史-02-罗爷爷/口述史02.m4a',
        text: `受访者基本信息
姓名：罗爷爷
年龄：61岁
在五四大街及周边胡同居住时长：68年，从小住在沙滩南巷
现居住地址：沙滩南巷
访谈日期：2025年12月3日
访谈地点：沙滩南巷巷内

访谈问题及受访者回答

Q：您从小在北京长大，长期生活在五四大街及周边，能和我们说说年轻时这儿的街道、店铺和环境，跟现在比有哪些不一样的地方吗？
A：以前这街上哪儿有店铺啊，全是住宅，没有现在的奶茶、炸鸡这些新玩意儿。最早买东西要么去合作社，要么是景山东街那些卖菜的地方，超市都是后来才有的。沿街商铺是非典（2003 年）以后才慢慢有的，都是居民把自己的门脸租出去，人家打通房子开的买卖。环境上，以前这儿叫北河沿、南河沿，有条河后来给填了，皇城根遗址也是后来才有的，以前就是南池子、北池子那片区域。小时候的树才那么细，现在都长得老粗了，不过前阵子有两棵六十年的老树给砍了。还有，以前卖糖葫芦、磨菜刀的都是串街串巷推着板车卖，现在都变成定点的商业了，游客也多了。

Q：小时候或者年轻的时候，您在这周边常做些什么？有没有什么印象特别深的事儿，比如玩耍的场景、和家人邻居的经历之类的？
A：我小时候就在这儿的树下弹球、挖坑玩儿。那时候家里孩子多，我们家五个，我是最小的，日子苦得很，还捡过煤核、吃窝头。后来插队去了平谷，待了一年半，76 年唐山地震的时候，插队的房子全塌了，我穿着大衣就跑回来了，那会儿这儿也受影响，全是地震棚，下大雨的时候水都能飘着西瓜，我们还去捡。工作后在故宫干了 32 年临时工，上班地方离住的近。邻里都是住了几十年的老街坊，现在老邻居少了，好多人搬走了。

Q：咱们五四大街是有历史意义的街道，您那时候了解它的一些历史背景吗？住在这儿，有没有觉得和住其他地方相比，有什么不一样的氛围？
A：我从小听家里人传，知道这儿是皇城里，离皇城根最近，我们家还是满族人，以前有个大宅院叫罗家园，后来盖电影大楼给拆了。北大红楼的历史我也清楚，毛泽东、蒋介石、孙中山都在这儿待过，我小时候就住北大红楼的 3 号宿舍，那时候这儿就是大学的宿舍区。要说不一样的氛围，主要就是红楼的革命文化，别的也没啥特别的，现在这块儿也要腾退了，大家都要搬走。

Q：这些年城市发展，五四大街的建筑、环境、来往的人都有不少变化。您觉得这些变化里，最让您怀念的是什么？又有哪些变化让您觉得生活更方便了？
A：最怀念的是以前的老样子，没有这么多商业化的东西，邻里之间也更亲近，还有那些从小看着长大的老树，以及串街串巷的小商贩。方便的地方就是现在买东西不用跑远了，超市到处都是，比以前的合作社、街边摊齐全多了，生活比以前便利不少。

Q：家里有没有保留着和五四大街有关的老物件，比如老照片、以前用的东西？
A：家里啥老物件都没留。我父亲那时候有老照片，后来哥哥们分房搬家，都弄丢了，我自己也没留。

Q：如果让您跟现在的年轻人讲讲五四大街以前的样子，您最想让他们知道什么，或者记住什么特点？
A：最想让他们知道，五四大街不只是一条普通的街，北大红楼的历史特别重要，这儿曾经住过很多有故事的人，也是革命文化的见证地。以前这儿全是住宅，没有现在这么多商铺，日子虽然苦，但有很多难忘的回忆，这些老历史可不能忘了。`
    },
    3: {
        name: '张爷爷',
        age: '70岁以上',
        location: '中国美术馆附近',
        audioSrc: '当代大街/口述史/口述史-03-张爷爷/20251203_154334.m4a',
        text: `受访者基本信息
姓名：张爷爷
年龄：推测70岁以上
在五四大街及周边胡同居住时长：60余年，10来岁时从西城区鼓楼附近搬至此处
现居住地址：中国美术馆附近
访谈日期：2025年12月3日
访谈地点：皇城根遗址公园

访谈问题及受访者回答

Q：您小时候的五四大街是什么样子的？我们还想了解它还叫"沙滩河"时的模样，以及后来是怎么改成"五四大街"的？
A：我年轻的时候，它就已经叫"五四大街"了，文革以后，大概是60年代之后，才确定叫这个名字，最早的时候不叫这个，后来就一直用"五四大街"这个名字了。我小时候印象里，不管是上山上学还是上班，对这儿记忆都很深。那会儿旁边的红楼不对外开放，我们平时没法进去看，原来红楼还是北大的一个校区，属于文物，一直被保护着。后来为了展示五四精神，周边环境都整治了，还专门围绕"五四"做了规划，尤其是广场那头的沙滩区域，有个后来修的标志，到现在差不多10来年，快20年了。

Q：除了1919年五四运动（学生游行），您还知道五四大街其他的历史故事吗？有没有去过红楼？
A：我记得红楼去过两次，里面的展览讲的都是跟五四运动相关的史实，还有五四运动的由来、一些老革命家的事迹，也保留了不少当时的遗址遗迹。展览不光展示五四运动的历史意义，连历代的一些革命旧址也有介绍，展示性特别强。

Q：从您小时候到现在，五四大街在生活方面，比如街上的店铺、来往的车辆有什么变化？这些变化给您的感受深吗？现在两边多是商铺，以前是不是以住宅为主？有没有特别想念的东西？
A：变化感受比较深的是车辆，现在交通比原来繁华多了，车也多了，其他方面倒没太留意。小时候五四大街两边确实住了很多人，大多是住宅，不像现在这样，很多改成商铺租出去做买卖。但我觉得现在的变化挺好的，能让年轻人和周边的人想起历史往事，提醒大家不要忘了过去的历史，这一点特别好，没有特别想念的旧事物。

Q：您是从西城区鼓楼那边搬过来的？搬来五四大街附近是因为工作原因吗？家里有没有传下来和五四大街相关的老物件？
A：原来住在西城区鼓楼那边，搬过来不是因为工作，是因为原来的居住环境不太好，想换个好点的居住环境。我是十几岁的时候才搬来这儿的，家里没有传下来和五四大街相关的老物件。

Q：如果像我们这样的年轻人，想跟家里小辈介绍五四大街，您觉得应该重点说些什么？
A：我平时会带着孩子去红楼看展览，而且红楼的展览经常更新。我会跟孩子讲展览里的历史遗迹故事，去那儿特别受教育——有些历史地方我之前不熟悉，有些历史事件也不太了解，通过看展览能多学历史知识，还能开阔眼界。所以跟小辈介绍的话，重点可以让他们去看红楼的展览，了解里面的历史遗迹和革命旧址，感受历史意义。

Q：您对皇城根遗址公园了解多少？它是哪类遗址？和皇城城墙有关吗？现在看到的红墙是以前原本就有的吗？
A：皇城根遗址公园建成到现在差不多20年了。它就是皇城城墙的遗址，原来这儿有一段皇城城墙，一直修到东华门，就是东华门、东安门外的那片皇城，西边还有个西安门，那边叫西皇城。现在看到的红墙，有一部分是原本保留下来的遗址，是最早没被拆掉的；剩下的遗址之前都被破坏了，原来这儿全是住宅和零散建筑，后来做了规划，把两条路之间的建筑清掉，才改成现在的市民休闲公园。

Q：刚才有位爷爷说五四大街以前是护城河，是这样吗？
A：确实有这回事。原来这儿底下有个东板桥，东板桥底下就是河，那时候是露天的明河。后来要修路，就把明河改成暗河了，这条暗河应该通到"一港"。其实北京不少地方地下都有暗河，这边叫北河，另一边还有南河，就是这两条河夹着中间的路，这都是历史了，可能是建国以后改造的。

Q：我们之后会把访谈录音和视频剪辑后放到网站上，记录五四大街的变迁，想确认您是否允许我们这么做？
A：这是教育后代的好事儿，挺好的，我同意。

访谈备注
1. 受访者思路清晰，对五四大街及皇城根遗址公园的历史变迁记忆准确，提及红楼展览、暗河改造等细节时表述具体，言谈间体现对区域历史传承的认可。
2. 访谈中受访者出现两处口误（"神剧""厨房的展览"），结合语境已修正为"史实""红楼里的展览"；提及暗河终点"一港"时表述模糊，因无更多背景信息，暂保留原表述。
3. 受访者见证了五四大街从"住宅为主"到"商业增多"、皇城根从"杂乱建筑"到"休闲公园"的变化，对当前环境整治和历史展示的成果持肯定态度。
4. 受访者同意授权访谈语录、视频用于项目网站制作，并愿意签署授权同意书。`
    },
    4: {
        name: '邹奶奶',
        age: '56岁',
        location: '中国美术馆附近',
        audioSrc: '当代大街/口述史/口述史-04-祁阿姨/20251203_162744.m4a',
        text: `受访者基本信息
姓名：邹奶奶
年龄：56岁
在五四大街及周边胡同居住时长：爱人从小居住于五四大街附近，结婚后随爱人一起居住40多年
现居住地址：中国美术馆附近
访谈日期：2025年12月3日
访谈地点：沙滩南巷巷口

访谈问题及受访者回答

Q：您在五四大街这边或者周边胡同住了大概多久，还记得年轻时这儿的街道、店铺跟现在比有什么不一样吗？
A：在沙滩南巷（五四大街周边）居住三十多年，爱人更是生在这儿、长在这儿。街道环境整体变化不大，房屋多年来保持原貌，北大红楼和皇城根遗址公园是变化较明显的地方；早年街道相对整齐，如今因游客增多，节假日（尤其十一后）人流密集，胡同里常乌央乌央挤满人。五四大街的美术用品店是长期保留的特色，多集中在中国美术馆对面，品类齐全，一直未消失；其他商铺则不断更替，早已不是当年的模样；早年购物以合作社、超市为主，现在多通过网购购买生活用品。

Q：您小时候或者年轻的时候，在五四大街这儿常干些什么？比如买东西、跟邻居一块儿唠嗑的时候，有没有哪件事或者哪个场景现在想起来还特别清楚？
A：年轻时常去超市采购生活用品，闲暇时会到景山、北海公园溜达，偶尔也会去故宫，晚上会在皇城根遗址公园跑步，周边还有不少人跳舞、下棋、打牌，氛围热闹。印象较深的是早年街道和胡同的宁静，邻里间生活气息浓厚；如今节假日游客爆满的场景也令人印象深刻，"一推门都撞人屁股"，甚至有直播直接开到门口。

Q：咱们五四大街是条有历史意义的街，您那时候知道它的一些历史事儿吗？住在这儿，有没有觉得跟住别的地方比，有什么不一样的氛围吗？
A：仅知道五四大街与五四运动相关，对其他历史事件并不清楚；北大红楼的展览是最近两年才开放的，之前并未对外公开，也没听过爱人讲过相关的老故事。最大的感受是安全且便利，地处市中心，出门乘车方便，距离多个公园近，日常休闲、出行都便捷；胡同虽小且窄，甚至有些地方存在不便，但独特的老城氛围让人觉得亲切。

Q：这些年城市发展，五四大街的房子、路上的车、来往的人都变了。您觉得这些变化里，最让您想念的是什么？又有哪些变化让您觉得日子过得更方便了？
A：想念早年街道的清净，以及邻里间纯粹的生活气息；对腾退搬迁感到可惜，舍不得住了几十年的地方，也遗憾这里即将面临的商业化转变。购物方式更便捷，从早年依赖合作社、超市，到如今能通过网购轻松购买各类用品；交通出行依旧便利，周边配套成熟，生活实用性强。

Q：您家里有没有保留着跟五四大街有关的老东西？比如老照片、以前买东西的票、用过的老物件，或者家里长辈传下来的跟这儿有关的小故事？有的话能不能跟我们讲讲？
A：家里没有保留与五四大街相关的老照片、旧票据或老物件，也没有流传下来专门与这里相关的长辈小故事。

Q：要是让您跟现在的年轻人说说五四大街以前的样子，您最想让他们知道什么事儿或者什么特点？
A：北京的小胡同大都是这样，都这么小小的，窄窄的。我们住的这条胡同因为门口的北大红楼让它变得吸引人，五四大街的美术用品店是多年不变的特色，这里有五四运动的历史印记，也曾是安全便利、充满烟火气的生活之地。

访谈备注
居住区域涉及腾退，范围从沙滩南巷往南至北池子、天安门附近，腾退原因是疏散人口、保障安全，后续可能走向商业化开发（如民宿）；该区域房屋有公房（多为六七十年代福利分房）和少量私房；五四大街游客集中在节假日，美术用品店因中国美术馆形成特色商圈。受访者对居住三十年的地方感情深厚，提到腾退时流露出惋惜之情，回忆早年生活时语气平和，对如今的便利变化表示认可，整体态度温和且真诚。受访者并非在五四大街周边工作（工作地点在西直门），该区域居民来源多样，并非都与皇宫相关，部分是通过国家福利分房迁入，也有少量私有房产持有者。`
    }
};

// 口述史音频状态
let oralAudio = null;
let oralAudioInitialized = false;

// 打开口述史弹窗
window.openOralModal = function(id) {
    console.log('========== 打开口述史弹窗 ==========');
    console.log('档案ID:', id);

    const modal = document.getElementById('oral-modal');
    const titleElement = document.getElementById('oral-modal-title');
    const infoElement = document.getElementById('oral-modal-info');
    const textElement = document.getElementById('oral-modal-text');
    const audioElement = document.getElementById('oral-audio');
    const audioSource = document.getElementById('oral-audio-source');
    const playBtn = document.getElementById('oral-play-btn');
    const playIcon = document.getElementById('play-icon');

    console.log('modal 元素:', modal ? '存在' : '不存在');
    console.log('titleElement 元素:', titleElement ? '存在' : '不存在');
    console.log('textElement 元素:', textElement ? '存在' : '不存在');

    // 获取对应的数据
    const data = oralHistoryData[id];
    if (!data) {
        console.error('❌ 未找到口述史数据，ID:', id);
        alert('未找到口述史数据');
        return;
    }

    console.log('口述史数据:', data.name);

    // 填充弹窗内容
    titleElement.textContent = data.name + '的口述档案';
    infoElement.textContent = `受访者：${data.name} | 年龄：${data.age} | 居住地：${data.location}`;
    textElement.textContent = data.text;

    // 设置音频源
    audioSource.src = data.audioSrc;
    audioElement.load();

    // 重置播放按钮状态
    playIcon.textContent = '▶️';
    playBtn.innerHTML = '<span id="play-icon">▶️</span> 聆听录音';

    // 初始化口述史音频
    if (!oralAudioInitialized) {
        oralAudio = audioElement;
        oralAudio.volume = 0.5; // 设置初始音量为50%
        oralAudioInitialized = true;

        // 监听音频播放结束事件
        oralAudio.addEventListener('ended', () => {
            playIcon.textContent = '▶️';
            playBtn.innerHTML = '<span id="play-icon">▶️</span> 聆听录音';
        });

        // 监听音频播放开始事件
        oralAudio.addEventListener('play', () => {
            playIcon.textContent = '⏸️';
            playBtn.innerHTML = '<span id="play-icon">⏸️</span> 暂停录音';
        });

        // 监听音频暂停事件
        oralAudio.addEventListener('pause', () => {
            playIcon.textContent = '▶️';
            playBtn.innerHTML = '<span id="play-icon">▶️</span> 继续播放';
        });
    } else {
        oralAudio = audioElement;
        oralAudio.volume = 0.5;
    }

    // 显示弹窗
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // 禁止背景滚动

    console.log(`打开口述史弹窗：${data.name}`);
}

// 关闭口述史弹窗
window.closeOralModal = function() {
    console.log('========== 关闭口述史弹窗 ==========');

    const modal = document.getElementById('oral-modal');
    const oralAudioElement = document.getElementById('oral-audio');
    const playBtn = document.getElementById('oral-play-btn');
    const playIcon = document.getElementById('play-icon');

    // 暂停音频并重置播放状态
    if (oralAudioElement) {
        oralAudioElement.pause();
        oralAudioElement.currentTime = 0;
    }

    // 重置播放按钮
    playIcon.textContent = '▶️';
    playBtn.innerHTML = '<span id="play-icon">▶️</span> 聆听录音';

    // 隐藏弹窗
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // 恢复背景滚动

    console.log('关闭口述史弹窗');
}

// 切换口述史音频播放/暂停
window.toggleOralAudio = function() {
    console.log('========== 切换音频播放/暂停 ==========');

    const audioElement = document.getElementById('oral-audio');
    const playBtn = document.getElementById('oral-play-btn');
    const playIcon = document.getElementById('play-icon');

    if (!audioElement) {
        console.error('未找到音频元素');
        return;
    }

    if (audioElement.paused) {
        // 如果音频暂停，则播放
        audioElement.play()
            .then(() => {
                playIcon.textContent = '⏸️';
                playBtn.innerHTML = '<span id="play-icon">⏸️</span> 暂停录音';
                console.log('口述史音频开始播放');
            })
            .catch(error => {
                console.error('音频播放失败:', error);
                alert('音频播放失败，请检查音频文件是否存在');
            });
    } else {
        // 如果音频正在播放，则暂停
        audioElement.pause();
        playIcon.textContent = '▶️';
        playBtn.innerHTML = '<span id="play-icon">▶️</span> 继续播放';
        console.log('口述史音频暂停');
    }
}

// 点击弹窗外部关闭弹窗
document.addEventListener('click', function(e) {
    const modal = document.getElementById('oral-modal');
    const modalContent = document.querySelector('.oral-modal-content');

    if (modal.classList.contains('show') && !modalContent.contains(e.target)) {
        closeOralModal();
    }
});

// ESC键关闭弹窗
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('oral-modal');
    if (modal && modal.classList.contains('show') && e.key === 'Escape') {
        closeOralModal();
    }
});

// ========== 初始化口述史按钮 ==========
function initOralHistoryButtons() {
    console.log('========== 初始化口述史按钮 ==========');

    const readButtons = document.querySelectorAll('.oral-read-btn');
    console.log('找到的按钮数量:', readButtons.length);

    if (readButtons.length === 0) {
        console.error('❌ 未找到任何口述史按钮！');
        return;
    }

    readButtons.forEach((btn, index) => {
        const id = btn.getAttribute('data-id');
        console.log(`按钮 ${index + 1}: data-id = ${id}`);

        if (!id) {
            console.error('❌ 按钮缺少 data-id 属性');
            return;
        }

        // 为按钮添加调试边框
        btn.style.outline = '1px solid #D4AF37';
        console.log(`按钮 ${id} 已添加调试样式`);

        btn.addEventListener('click', function(e) {
            console.log('---------- 阅读按钮被点击 ----------');
            console.log('点击的按钮:', btn);
            console.log('事件对象:', e);
            console.log('提取的 ID:', id);

            e.preventDefault();
            e.stopPropagation();

            // 调用 openOralModal
            if (typeof window.openOralModal === 'function') {
                console.log('✓ openOralModal 函数存在，准备调用...');
                window.openOralModal(parseInt(id));
            } else {
                console.error('❌ openOralModal 函数未定义');
                alert('函数未定义错误');
            }
        });
    });

    console.log('口述史按钮初始化完成');
}

// ========== 当代影像 - DOCX文件读取功能 ==========
// 加载并显示DOCX文件内容
function loadDocxContent() {
    console.log('========== 加载DOCX文件 ==========');

    const docxUrl = '当代大街/当代影像.docx';
    const contentDiv = document.getElementById('docx-content');
    const loadingDiv = document.getElementById('docx-loading');

    if (!contentDiv || !loadingDiv) {
        console.error('❌ 未找到DOCX内容容器元素');
        return;
    }

    // 使用fetch获取文件
    fetch(docxUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.arrayBuffer();
        })
        .then(arrayBuffer => {
            console.log('✓ 文件已加载，开始解析');

            // 使用mammoth.js将DOCX转换为HTML
            return mammoth.convertToHtml({ arrayBuffer: arrayBuffer });
        })
        .then(result => {
            const htmlContent = result.value;
            const messages = result.messages;

            console.log('✓ DOCX解析完成');
            console.log('解析消息:', messages);

            // 显示内容
            contentDiv.innerHTML = htmlContent;
            loadingDiv.style.display = 'none';

            console.log('✓ 内容已渲染到页面');
        })
        .catch(error => {
            console.error('❌ 加载DOCX文件失败:', error);
            loadingDiv.innerHTML = `<p class="error-message">加载失败：${error.message}</p>`;
            contentDiv.innerHTML = '';
        });
}

// ========== 当代影像 - 现代照片展示功能 ==========
// 地标数据配置
const landmarkData = {
    'pku-red-building': {
        name: '北京大学红楼',
        description: '北京大学红楼是中国近代史上的重要建筑，见证了五四运动等重大历史事件。这里收藏了众多珍贵的历史文物和文献资料。',
        folder: '数字资源库 (2)/现代照片/北大红楼'
    },
    'national-art-museum': {
        name: '中国美术馆',
        description: '中国美术馆是中国唯一的国家造型艺术博物馆，收藏和展示中国近现代艺术作品，建筑风格融合了中国传统元素。',
        folder: '数字资源库 (2)/现代照片/中国美术馆'
    },
    'street': {
        name: '大街道路',
        description: '五四大街连接着东城区多个重要地标，街道两旁林立着众多历史文化建筑，是北京城市风貌的重要展示窗口。',
        folder: '数字资源库 (2)/现代照片/大街道路'
    },
    'imperial-city-park': {
        name: '皇城根遗址',
        description: '皇城根遗址公园是北京市中心的绿色休闲空间，保留了明清皇城的红墙遗迹，是市民休闲和文化体验的好去处。',
        folder: '数字资源库 (2)/现代照片/皇城根遗址'
    },
    'hutong': {
        name: '胡同',
        description: '沙滩南巷等胡同保留了老北京的传统文化和生活方式，是体验北京胡同文化和居民日常生活的理想场所。',
        folder: '数字资源库 (2)/现代照片/胡同'
    }
};

// 加载指定地标的图片
function loadLandmarkImages(locationId) {
    console.log(`========== 加载地标图片: ${locationId} ==========`);

    const landmark = landmarkData[locationId];
    if (!landmark) {
        console.error('❌ 未找到地标数据:', locationId);
        return;
    }

    // 更新标题和描述
    document.getElementById('gallery-title').textContent = landmark.name;
    document.getElementById('gallery-description').textContent = landmark.description;

    // 显示加载状态
    const loadingDiv = document.getElementById('images-loading');
    const imagesGrid = document.getElementById('images-grid');

    loadingDiv.style.display = 'block';
    imagesGrid.innerHTML = '';

    // 获取文件夹中的所有图片
    // 注意：由于浏览器安全限制，无法直接读取文件夹内容
    // 这里使用预定义的图片列表（基于实际的文件列表）
    const imageFiles = getImagesForLandmark(locationId);

    if (imageFiles.length === 0) {
        loadingDiv.innerHTML = '<p>暂无图片</p>';
        return;
    }

    let loadedCount = 0;
    const totalCount = imageFiles.length;

    // 加载图片
    imageFiles.forEach((filename, index) => {
        const imgPath = `${landmark.folder}/${filename}`;
        const imgElement = new Image();

        imgElement.onload = function() {
            loadedCount++;
            console.log(`✓ 图片加载成功: ${filename}`);

            // 创建图片卡片
            const imageCard = document.createElement('div');
            imageCard.className = 'image-card';
            imageCard.style.animationDelay = `${index * 0.1}s`;

            const imgContainer = document.createElement('div');
            imgContainer.className = 'image-container';

            const img = document.createElement('img');
            img.src = imgPath;
            img.alt = filename;
            img.className = 'gallery-image';

            const imgCaption = document.createElement('div');
            imgCaption.className = 'image-caption';
            imgCaption.textContent = filename.split('-')[0];

            imgContainer.appendChild(img);
            imageCard.appendChild(imgContainer);
            imageCard.appendChild(imgCaption);

            imagesGrid.appendChild(imageCard);

            // 所有图片加载完成
            if (loadedCount === totalCount) {
                loadingDiv.style.display = 'none';
                console.log(`✓ 所有图片加载完成: ${totalCount}张`);
            }
        };

        imgElement.onerror = function() {
            loadedCount++;
            console.error(`❌ 图片加载失败: ${filename}`);

            if (loadedCount === totalCount) {
                loadingDiv.style.display = 'none';
                if (imagesGrid.children.length === 0) {
                    loadingDiv.innerHTML = '<p class="error-message">图片加载失败</p>';
                    loadingDiv.style.display = 'block';
                }
            }
        };

        // 触发图片加载
        imgElement.src = imgPath;
    });
}

// 获取指定地标的图片文件列表
function getImagesForLandmark(locationId) {
    const imageMaps = {
        'pku-red-building': [
            '北大红楼内景1楼-01-1119-汤摄.JPG',
            '北大红楼内景1楼-03-1119-汤摄.JPG',
            '北大红楼内景2楼-07-1119-汤摄.JPG',
            '北大红楼内景2楼-09-1119-汤摄.JPG',
            '北大红楼内景2楼-10-1119-汤摄.JPG',
            '北大红楼内景2楼-11-1119-汤摄.JPG',
            '北大红楼内景2楼-13-1119-汤摄.JPG',
            '北大红楼内景2楼-14-1119-汤摄.JPG',
            '北大红楼外景-01-1119-汤摄.JPG',
            '北大红楼外景-02-1119-汤摄.JPG',
            '北大红楼外景-03-1119-汤摄.JPG',
            '北大红楼外景-05-1119-汤摄.JPG'
        ],
        'national-art-museum': [
            '美术馆雕塑.jpeg',
            '美术馆内景.jpeg',
            '美术馆外观1.jpeg',
            '美术馆外观2.jpg'
        ],
        'street': [
            '五四大街街景-01-1119-汤摄.JPG',
            '五四大街街景-02-1119-汤摄.JPG',
            '五四大街街景-03-1119-汤摄.JPG',
            '五四大街街景-04-1119-汤摄.JPG',
            '五四大街街景-05-1119-汤摄.JPG',
            '五四大街街景-06-1119-汤摄.JPG',
            '五四大街街景-07-1119-汤摄.JPG',
            '五四大街街景-08-1119-汤摄.JPG',
            '五四大街街景-09-1119-汤摄.JPG',
            '五四大街街景-10-1119-汤摄.JPG',
            '五四大街街景-11-1119-汤摄.JPG',
            '五四大街街景-12-1119-汤摄.JPG',
            '五四大街街景-13-1203-汤摄.JPG'
        ],
        'imperial-city-park': [
            '皇城根遗址公园标识-12-1203-王摄.jpeg',
            '皇城根遗址公园红墙-17-1203-王摄..jpeg',
            '皇城根遗址公园景色-01-1203-汤摄.JPG',
            '皇城根遗址公园景色-02-1203-汤摄.JPG',
            '皇城根遗址公园景色-03-1203-汤摄.JPG',
            '皇城根遗址公园景色-04-1203-汤摄.JPG',
            '皇城根遗址公园景色-05-1203-汤摄.JPG',
            '皇城根遗址公园景色-06-1203-汤摄.JPG',
            '皇城根遗址公园景色-07-1203-汤摄.JPG',
            '皇城根遗址公园景色-08-1203-汤摄.JPG',
            '皇城根遗址公园景色-09-1203-汤摄.JPG',
            '皇城根遗址公园景色-10-1203-汤摄.JPG',
            '皇城根遗址公园景色-11-1203-汤摄.JPG',
            '皇城根遗址公园居民生活-14-1203-王摄..jpeg',
            '皇城根遗址公园居民生活-15-1203-王摄..jpeg',
            '皇城根遗址公园树枝-16-1203-王摄..jpeg',
            '皇城根遗址公园沿路大街-12-1203-王摄..jpeg',
            '皇城根遗址公园沿路胡同-13-1203-王摄..jpeg'
        ],
        'hutong': [
            '沙滩南巷巷景-01-1119-汤摄.JPG',
            '沙滩南巷巷景-02-1119-汤摄.JPG',
            '沙滩南巷巷景-03-1119-汤摄.JPG',
            '沙滩南巷巷景-04-1203-汤摄.JPG',
            '沙滩南巷巷景-05-1203-汤摄.JPG'
        ]
    };

    return imageMaps[locationId] || [];
}

// 初始化地标导航
function initLandmarkNavigation() {
    const navItems = document.querySelectorAll('.landmark-nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const locationId = this.getAttribute('data-location');

            // 移除所有active类
            navItems.forEach(i => i.classList.remove('active'));

            // 添加active类到当前选中的项
            this.classList.add('active');

            // 加载对应地标的图片
            loadLandmarkImages(locationId);

            console.log(`切换到地标: ${locationId}`);
        });
    });

    console.log('地标导航初始化完成');
}

// 当页面加载完成后，如果是当代大街页面，加载DOCX内容
document.addEventListener('DOMContentLoaded', function() {
    // 延迟加载，确保所有资源已准备好
    setTimeout(function() {
        loadDocxContent();
    }, 1000);

    // 初始化子板块导航
    initSubsectionNav();

    // 初始化地标导航并加载第一个地标的图片
    initLandmarkNavigation();
    setTimeout(function() {
        loadLandmarkImages('pku-red-building');
    }, 1500);
});

// ========== 子板块导航功能 ==========
function initSubsectionNav() {
    const tabs = document.querySelectorAll('.subsection-tab');
    const contents = document.querySelectorAll('.subsection-content');

    if (tabs.length === 0) {
        console.log('未找到子板块导航');
        return;
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');

            // 移除所有active类
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // 添加active类到当前选中的tab和content
            this.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }

            console.log(`切换到子板块: ${targetId}`);
        });
    });

    console.log('子板块导航初始化完成');
}

// ========== 数字资源库功能 ==========

// 照片筛选功能
function filterPhotos(category) {
    console.log(`========== 筛选照片: ${category} ==========`);
    
    const photoItems = document.querySelectorAll('.modern-photo-item');
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    // 更新按钮状态
    categoryBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === category || (category === 'all' && btn.textContent === '全部')) {
            btn.classList.add('active');
        }
    });
    
    // 筛选照片
    photoItems.forEach(item => {
        if (category === 'all') {
            item.classList.remove('hidden');
        } else {
            const itemCategory = item.getAttribute('data-category');
            if (itemCategory === category) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        }
    });
    
    console.log(`已显示类别: ${category === 'all' ? '全部' : category}`);
}

// ========== 五四论坛功能 ==========

// 点赞帖子
function likePost(postId) {
    console.log(`========== 帖子${postId}被点赞 ==========`);
    
    const likeBtn = event.target.closest('.like-btn');
    const currentLikes = parseInt(likeBtn.textContent.trim().replace(/\D/g, '')) || 0;
    
    // 切换点赞状态
    if (likeBtn.classList.contains('liked')) {
        likeBtn.classList.remove('liked');
        likeBtn.innerHTML = `👍 ${currentLikes - 1}`;
        console.log(`取消点赞，当前赞数: ${currentLikes - 1}`);
    } else {
        likeBtn.classList.add('liked');
        likeBtn.innerHTML = `👍 ${currentLikes + 1}`;
        console.log(`点赞成功，当前赞数: ${currentLikes + 1}`);
    }
    
    // 添加点赞动画效果
    likeBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        likeBtn.style.transform = '';
    }, 200);
}

// 展开/收起评论
function toggleComments(postId) {
    console.log(`========== 切换评论显示: ${postId} ==========`);
    
    const commentsSection = document.getElementById(`comments-${postId}`);
    if (commentsSection) {
        const isHidden = !commentsSection.classList.contains('show');
        
        if (isHidden) {
            commentsSection.classList.add('show');
            event.target.closest('.comment-btn').innerHTML = '💬 收起评论';
            console.log('展开评论');
        } else {
            commentsSection.classList.remove('show');
            event.target.closest('.comment-btn').innerHTML = '💬 评论';
            console.log('收起评论');
        }
    }
}

// 发表帖子
function submitPost() {
    console.log('========== 发表新帖 ==========');
    
    const titleInput = document.getElementById('postTitle');
    const categorySelect = document.getElementById('postCategory');
    const contentInput = document.getElementById('postContent');
    
    const title = titleInput.value.trim();
    const category = categorySelect.value;
    const content = contentInput.value.trim();
    
    // 简单验证
    if (!title) {
        alert('请输入帖子标题');
        titleInput.focus();
        return;
    }
    
    if (!content) {
        alert('请输入帖子内容');
        contentInput.focus();
        return;
    }
    
    // 模拟发帖（实际项目中需要后端支持）
    console.log('帖子标题:', title);
    console.log('帖子类别:', category);
    console.log('帖子内容:', content);
    
    // 显示成功提示
    alert('帖子发布成功！');
    
    // 清空表单
    titleInput.value = '';
    contentInput.value = '';
    
    // 实际项目中这里会添加新帖子到DOM并调用后端API
    console.log('帖子已提交（演示模式）');
}

// 发表评论
function submitComment(postId, inputElement) {
    console.log(`========== 帖子${postId}发表评论 ==========`);
    
    const commentText = inputElement.value.trim();
    
    if (!commentText) {
        alert('请输入评论内容');
        inputElement.focus();
        return;
    }
    
    console.log('评论内容:', commentText);
    
    // 模拟添加评论到DOM
    const commentsSection = document.getElementById(`comments-${postId}`);
    if (commentsSection) {
        const addCommentDiv = commentsSection.querySelector('.add-comment');
        
        const newComment = document.createElement('div');
        newComment.className = 'comment';
        newComment.innerHTML = `
            <div class="comment-avatar">😊</div>
            <div class="comment-content">
                <span class="comment-author">我</span>
                <span class="comment-time">刚刚</span>
                <p class="comment-text">${commentText}</p>
                <div class="comment-actions">
                    <button class="comment-action-btn">👍 0</button>
                    <button class="comment-action-btn">回复</button>
                </div>
            </div>
        `;
        
        commentsSection.insertBefore(newComment, addCommentDiv);
    }
    
    // 清空输入框
    inputElement.value = '';
    
    console.log('评论已发表（演示模式）');
}

// 绑定评论发表事件
document.addEventListener('DOMContentLoaded', function() {
    const commentSubmitBtns = document.querySelectorAll('.comment-submit-btn');
    commentSubmitBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const commentsSection = this.closest('.comments-section');
            const inputElement = commentsSection.querySelector('.comment-input');
            if (inputElement) {
                const postId = commentsSection.id.replace('comments-', '');
                submitComment(postId, inputElement);
            }
        });
    });
    
    // 绑定评论输入框回车事件
    const commentInputs = document.querySelectorAll('.comment-input');
    commentInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const commentsSection = this.closest('.comments-section');
                const submitBtn = commentsSection.querySelector('.comment-submit-btn');
                if (submitBtn) {
                    submitBtn.click();
                }
            }
        });
    });
});

// 加载更多帖子
function loadMorePosts() {
    console.log('========== 加载更多帖子 ==========');
    
    const loadMoreBtn = event.target;
    
    // 显示加载动画
    loadMoreBtn.innerHTML = '加载中...';
    loadMoreBtn.disabled = true;
    
    // 模拟加载延迟
    setTimeout(() => {
        alert('没有更多帖子了');
        loadMoreBtn.innerHTML = '加载更多帖子';
        loadMoreBtn.disabled = false;
        console.log('加载完成（演示模式）');
    }, 1000);
}

// 分享帖子
function sharePost(postId) {
    console.log(`========== 分享帖子${postId} ==========`);
    
    // 模拟分享功能
    const shareData = {
        title: `五四论坛帖子 #${postId}`,
        text: '分享自五四大街数字记忆项目',
        url: window.location.href
    };
    
    // 检查是否支持Web Share API
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => console.log('分享成功'))
            .catch((error) => console.log('分享失败:', error));
    } else {
        // 不支持则复制链接到剪贴板
        navigator.clipboard.writeText(window.location.href)
            .then(() => {
                alert('链接已复制到剪贴板！');
                console.log('链接已复制');
            })
            .catch(() => {
                alert('复制失败，请手动复制链接');
            });
    }
}

// 为分享按钮绑定事件
document.addEventListener('DOMContentLoaded', function() {
    const shareBtns = document.querySelectorAll('.share-btn');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', sharePost);
    });
});

// 数字资源库页面初始化
function initDigitalLibrary() {
    console.log('========== 初始化数字资源库 ==========');
    
    // 检查当前页面是否为数字资源库
    const digitalLibraryPage = document.getElementById('digital-library');
    if (digitalLibraryPage && digitalLibraryPage.classList.contains('active')) {
        console.log('数字资源库页面已激活');
        
        // 初始化照片筛选
        const categoryBtns = document.querySelectorAll('.category-btn');
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const category = this.textContent;
                if (category === '全部') {
                    filterPhotos('all');
                } else {
                    filterPhotos(this.textContent);
                }
            });
        });
        
        console.log('数字资源库初始化完成');
    }
}

// 页面切换时初始化相应功能
const originalNavigateTo = window.navigateTo;
window.navigateTo = function(pageId) {
    console.log(`========== 导航到: ${pageId} ==========`);
    
    // 调用原始导航函数
    originalNavigateTo(pageId);
    
    // 延迟初始化页面特定功能
    setTimeout(() => {
        if (pageId === 'digital-library') {
            initDigitalLibrary();
        }
    }, 500);
};

console.log('数字资源库功能已加载');

// ========== 首页互动地图动画功能 ==========

// 地图动画状态
let mapAnimationStarted = false;

// 开始地图动画
function startMapAnimation() {
    console.log('========== 开始地图动画 ==========');
    
    // 防止重复点击
    if (mapAnimationStarted) {
        console.log('动画已在进行中，忽略重复点击');
        return;
    }
    
    mapAnimationStarted = true;
    
    // 获取所有地标标签
    const labels = document.querySelectorAll('.landmark-label');
    if (labels.length === 0) {
        console.error('未找到地标标签');
        return;
    }
    
    // 禁用按钮，防止重复点击
    const exploreButton = document.querySelector('.explore-button');
    if (exploreButton) {
        exploreButton.disabled = true;
        exploreButton.textContent = '探索中...';
        exploreButton.style.opacity = '0.7';
    }
    
    // 依次显示标签，每个标签间隔2秒
    labels.forEach((label, index) => {
        setTimeout(function() {
            label.classList.add('show');
            console.log(`标签 ${index + 1} 已显示: ${label.querySelector('.label-title').textContent}`);
        }, index * 2000); // 每个标签间隔2秒
    });
    
    // 所有标签显示完成后，恢复按钮状态
    const totalTime = labels.length * 2000;
    setTimeout(function() {
        if (exploreButton) {
            exploreButton.textContent = '探索完成';
            exploreButton.style.opacity = '1';
        }
        console.log('所有地标标签已显示完毕');
    }, totalTime);
}
