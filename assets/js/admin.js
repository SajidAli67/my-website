/**
 * Sajid Ali Portfolio - Admin CMS Engine
 * Client-side authentication, Project CRUD, IndexedDB image handling, and JSZip Backup/Restore
 */

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Admin@123";

// State
let currentEditId = null;
let tempTechList = [];
let tempFeatureList = [];
let tempResultList = [];
let tempGalleryList = []; // Array of { key, file, title, description, isNew, previewUrl }
let tempCoverFile = null;
let tempCoverPreviewUrl = null;

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Check Authentication
    checkAuth();

    // 2. Initialize IndexedDB
    await window.portfolioDB.init();

    // 3. Check for URL edit parameter
    const params = new URLSearchParams(window.location.search);
    const editId = params.get('edit') || params.get('id');

    // 4. Initialize Dashboard & Tables
    renderDashboardStats();
    renderProjectsTable();
    loadAdminSettings();

    // Setup Event Listeners
    setupAdminEvents();

    if (editId) {
        openEditProject(editId);
    }
});

/**
 * Authentication Gate
 */
function checkAuth() {
    const isAuth = sessionStorage.getItem('portfolio_admin_auth') === 'true';
    const loginModalEl = document.getElementById('loginModal');
    const adminMain = document.getElementById('adminApp');

    if (!isAuth) {
        adminMain.style.display = 'none';
        const loginModal = new bootstrap.Modal(loginModalEl, { backdrop: 'static', keyboard: false });
        loginModal.show();
    } else {
        adminMain.style.display = 'block';
    }
}

function handleLogin(e) {
    e.preventDefault();
    const user = document.getElementById('adminUsername').value.trim();
    const pass = document.getElementById('adminPassword').value.trim();
    const errorEl = document.getElementById('loginError');

    if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
        sessionStorage.setItem('portfolio_admin_auth', 'true');
        const loginModalEl = document.getElementById('loginModal');
        const modal = bootstrap.Modal.getInstance(loginModalEl);
        if (modal) modal.hide();
        document.getElementById('adminApp').style.display = 'block';
        errorEl.classList.add('d-none');
    } else {
        errorEl.textContent = 'Invalid credentials. Please verify username and password.';
        errorEl.classList.remove('d-none');
    }
}

function handleLogout() {
    sessionStorage.removeItem('portfolio_admin_auth');
    window.location.reload();
}

/**
 * Render Dashboard Metrics
 */
async function renderDashboardStats() {
    const raw = localStorage.getItem('portfolio_projects');
    const projects = raw ? JSON.parse(raw) : [];

    const totalCount = projects.length;
    const featuredCount = projects.filter(p => p.featured).length;
    const categories = new Set(projects.map(p => p.category)).size;

    const allImages = await window.portfolioDB.getAllImages();
    const imageCount = Object.keys(allImages).length;

    document.getElementById('statTotalProjects').textContent = totalCount;
    document.getElementById('statFeaturedProjects').textContent = featuredCount;
    document.getElementById('statCategories').textContent = categories;
    document.getElementById('statTotalImages').textContent = `${imageCount} stored`;
}

/**
 * Render Projects Table
 */
async function renderProjectsTable(filterTerm = '') {
    const tbody = document.getElementById('projectsTableBody');
    if (!tbody) return;

    const raw = localStorage.getItem('portfolio_projects');
    const projects = raw ? JSON.parse(raw) : [];

    tbody.innerHTML = '';

    const filtered = projects.filter(p => {
        if (!filterTerm) return true;
        const q = filterTerm.toLowerCase();
        return (p.name && p.name.toLowerCase().includes(q)) ||
               (p.category && p.category.toLowerCase().includes(q)) ||
               (p.client && p.client.toLowerCase().includes(q));
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-muted">No projects found.</td></tr>`;
        return;
    }

    for (const proj of filtered) {
        let imgSrc = '';
        if (proj.coverImageKey) {
            imgSrc = await window.portfolioDB.getImageURL(proj.coverImageKey);
        }
        if (!imgSrc) {
            imgSrc = createProjectSVG(proj.name, proj.category);
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="width: 70px;">
                <img src="${imgSrc}" class="admin-project-cover" alt="${escapeHTML(proj.name)} cover image">
            </td>
            <td>
                <div class="fw-bold text-main">${escapeHTML(proj.name)}</div>
                <div class="small text-muted">${escapeHTML(proj.slug || '')}</div>
                <div class="small text-muted admin-project-summary">${escapeHTML(proj.shortDescription || '')}</div>
            </td>
            <td>
                <span class="badge bg-light text-dark border">${escapeHTML(proj.category)}</span>
            </td>
            <td>
                <div class="small fw-semibold">${escapeHTML(proj.client || 'Internal')}</div>
                <div class="small text-muted">${escapeHTML(proj.year || '')}</div>
            </td>
            <td>
                <div class="small fw-semibold">${escapeHTML(proj.status || 'Draft')}</div>
                ${proj.featured ? '<span class="badge bg-primary-subtle text-primary mt-1">Featured</span>' : ''}
            </td>
            <td>
                <div class="admin-tech-list">${(Array.isArray(proj.technologies) ? proj.technologies : []).map(tech => `<span class="admin-tech-chip">${escapeHTML(tech)}</span>`).join('') || '<span class="small text-muted">No technologies added</span>'}</div>
            </td>
            <td class="admin-gallery-cell"></td>
            <td class="text-end">
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-dark" onclick="openEditProject('${proj.id}')" title="Edit project" aria-label="Edit ${escapeHTML(proj.name)}">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn btn-outline-primary" onclick="exportSingleProjectZip('${proj.id}')" title="Export project ZIP" aria-label="Export ${escapeHTML(proj.name)} as ZIP">
                        <i class="bi bi-file-earmark-zip"></i>
                    </button>
                    <a href="project-details.html?id=${encodeURIComponent(proj.id)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-secondary" title="View case study" aria-label="View ${escapeHTML(proj.name)} case study">
                        <i class="bi bi-eye"></i>
                    </a>
                    <button class="btn btn-outline-danger" onclick="confirmDeleteProject('${proj.id}', '${escapeHTML(proj.name).replace(/'/g, "\\'")}')" title="Delete project" aria-label="Delete ${escapeHTML(proj.name)}">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </td>
        `;
        const galleryCell = tr.querySelector('.admin-gallery-cell');
        const galleryItems = Array.isArray(proj.galleryImageKeys) ? proj.galleryImageKeys : [];
        if (galleryItems.length) {
            const strip = document.createElement('div');
            strip.className = 'admin-gallery-strip';
            for (const [index, item] of galleryItems.entries()) {
                const src = item.key ? await window.portfolioDB.getImageURL(item.key) : '';
                if (!src) continue;
                const thumb = document.createElement('img');
                thumb.src = src;
                thumb.alt = item.title || `${proj.name} screenshot ${index + 1}`;
                thumb.title = item.title || `Screenshot ${index + 1}`;
                thumb.loading = 'lazy';
                thumb.addEventListener('click', () => window.open(src, '_blank', 'noopener,noreferrer'));
                strip.appendChild(thumb);
            }
            if (strip.childElementCount) galleryCell.appendChild(strip);
            else galleryCell.innerHTML = '<span class="small text-muted">No screenshot files</span>';
            const count = document.createElement('div');
            count.className = 'small text-muted mt-1';
            count.textContent = `${galleryItems.length} screenshot${galleryItems.length === 1 ? '' : 's'}`;
            galleryCell.appendChild(count);
        } else {
            galleryCell.innerHTML = '<span class="small text-muted">No screenshots</span>';
        }
        tbody.appendChild(tr);
    }
}

/**
 * Open Project Modal for Creating / Editing
 */
async function openEditProject(id = null) {
    currentEditId = id;
    const modalEl = document.getElementById('projectModal');
    const modalTitle = document.getElementById('projectModalTitle');
    const form = document.getElementById('projectForm');
    form.reset();

    // Reset temporary states
    tempTechList = [];
    tempFeatureList = [];
    tempResultList = [];
    tempGalleryList = [];
    tempCoverFile = null;
    tempCoverPreviewUrl = null;
    document.getElementById('coverImagePreview').style.display = 'none';
    document.getElementById('coverPreviewWrap').style.display = 'none';

    if (id) {
        modalTitle.textContent = 'Edit Project';
        const raw = localStorage.getItem('portfolio_projects');
        const projects = raw ? JSON.parse(raw) : [];
        const proj = projects.find(p => p.id === id);

        if (proj) {
            document.getElementById('projName').value = proj.name || '';
            document.getElementById('projSlug').value = proj.slug || '';
            document.getElementById('projCategory').value = proj.category || 'Full Stack & ERP';
            document.getElementById('projYear').value = proj.year || '';
            document.getElementById('projClient').value = proj.client || '';
            document.getElementById('projRole').value = proj.role || '';
            document.getElementById('projStatus').value = proj.status || 'Live';
            document.getElementById('projLiveUrl').value = proj.liveUrl || '';
            document.getElementById('projGithubUrl').value = proj.githubUrl || '';
            document.getElementById('projFeatured').checked = !!proj.featured;
            document.getElementById('projShortDesc').value = proj.shortDescription || '';
            document.getElementById('projFullDesc').value = proj.fullDescription || '';
            document.getElementById('projChallenge').value = proj.challenge || '';
            document.getElementById('projSolution').value = proj.solution || '';
            document.getElementById('projProcess').value = proj.developmentProcess || '';

            tempTechList = [...(proj.technologies || [])];
            tempFeatureList = [...(proj.features || [])];
            tempResultList = [...(proj.results || [])];

            // Load Cover Preview from DB
            if (proj.coverImageKey) {
                const coverUrl = await window.portfolioDB.getImageURL(proj.coverImageKey);
                if (coverUrl) {
                    const img = document.getElementById('coverImagePreview');
                    img.src = coverUrl;
                    img.style.display = 'block';
                    document.getElementById('coverPreviewWrap').style.display = 'flex';
                }
            }

            // Load Gallery Images from DB
            if (proj.galleryImageKeys && proj.galleryImageKeys.length > 0) {
                for (const item of proj.galleryImageKeys) {
                    const imgUrl = await window.portfolioDB.getImageURL(item.key);
                    tempGalleryList.push({
                        key: item.key,
                        file: null,
                        title: item.title || '',
                        description: item.description || '',
                        isNew: false,
                        previewUrl: imgUrl
                    });
                }
            }
        }
    } else {
        modalTitle.textContent = 'Add New Project';
        document.getElementById('projYear').value = new Date().getFullYear();
    }

    renderTagLists();
    renderGalleryList();

    const modal = new bootstrap.Modal(modalEl);
    modal.show();
}

/**
 * Handle Project Form Submission (Save Project)
 */
async function handleProjectSubmit(e) {
    e.preventDefault();
    const saveBtn = document.getElementById('saveProjectBtn');
    saveBtn.disabled = true;
    saveBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>Saving...`;

    try {
        const raw = localStorage.getItem('portfolio_projects');
        let projects = raw ? JSON.parse(raw) : [];

        const name = document.getElementById('projName').value.trim();
        let slug = document.getElementById('projSlug').value.trim();
        if (!slug) {
            slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }

        const projectId = currentEditId || (`proj_${Date.now()}`);
        let existingProj = projects.find(p => p.id === projectId);

        // 1. Handle Cover Image
        let coverKey = existingProj?.coverImageKey || null;
        if (tempCoverFile) {
            coverKey = `img_${projectId}_cover_${Date.now()}`;
            await window.portfolioDB.saveImage(coverKey, tempCoverFile);
        }

        // 2. Handle Gallery Images
        const finalGallery = [];
        for (let i = 0; i < tempGalleryList.length; i++) {
            const item = tempGalleryList[i];
            let itemKey = item.key;
            if (item.isNew && item.file) {
                itemKey = `img_${projectId}_gallery_${i}_${Date.now()}`;
                await window.portfolioDB.saveImage(itemKey, item.file);
            }
            finalGallery.push({
                key: itemKey,
                title: item.title,
                description: item.description
            });
        }

        const projectData = {
            id: projectId,
            name: name,
            slug: slug,
            category: document.getElementById('projCategory').value,
            year: document.getElementById('projYear').value,
            client: document.getElementById('projClient').value,
            role: document.getElementById('projRole').value,
            status: document.getElementById('projStatus').value,
            liveUrl: document.getElementById('projLiveUrl').value,
            githubUrl: document.getElementById('projGithubUrl').value,
            featured: document.getElementById('projFeatured').checked,
            shortDescription: document.getElementById('projShortDesc').value,
            fullDescription: document.getElementById('projFullDesc').value,
            challenge: document.getElementById('projChallenge').value,
            solution: document.getElementById('projSolution').value,
            developmentProcess: document.getElementById('projProcess').value,
            technologies: tempTechList,
            features: tempFeatureList,
            results: tempResultList,
            coverImageKey: coverKey,
            galleryImageKeys: finalGallery
        };

        if (currentEditId) {
            const idx = projects.findIndex(p => p.id === currentEditId);
            if (idx !== -1) {
                projects[idx] = projectData;
            } else {
                projects.unshift(projectData);
            }
        } else {
            projects.unshift(projectData);
        }

        localStorage.setItem('portfolio_projects', JSON.stringify(projects));

        // Remove replaced or removed image blobs so edits do not leave orphaned media.
        if (existingProj) {
            const retainedKeys = new Set([
                projectData.coverImageKey,
                ...projectData.galleryImageKeys.map(item => item.key)
            ].filter(Boolean));
            const previousKeys = [
                existingProj.coverImageKey,
                ...(existingProj.galleryImageKeys || []).map(item => item.key)
            ].filter(Boolean);
            for (const key of previousKeys) {
                if (!retainedKeys.has(key)) await window.portfolioDB.deleteImage(key);
            }
        }

        const modalEl = document.getElementById('projectModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        if (modal) modal.hide();

        renderDashboardStats();
        renderProjectsTable();

        alert('Project saved successfully!');
    } catch (err) {
        console.error('Save project error:', err);
        alert('Error saving project: ' + err.message);
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = 'Save Project';
    }
}

/**
 * Confirm and Delete Project
 */
let projectToDeleteId = null;
function confirmDeleteProject(id, name) {
    projectToDeleteId = id;
    document.getElementById('deleteProjectName').textContent = name;
    const modalEl = document.getElementById('deleteConfirmModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
}

async function executeDeleteProject() {
    if (!projectToDeleteId) return;

    try {
        const raw = localStorage.getItem('portfolio_projects');
        let projects = raw ? JSON.parse(raw) : [];
        const proj = projects.find(p => p.id === projectToDeleteId);

        if (proj) {
            // Delete cover image
            if (proj.coverImageKey) {
                await window.portfolioDB.deleteImage(proj.coverImageKey);
            }
            // Delete gallery images
            if (proj.galleryImageKeys) {
                for (const g of proj.galleryImageKeys) {
                    if (g.key) await window.portfolioDB.deleteImage(g.key);
                }
            }
            // Delete metadata
            projects = projects.filter(p => p.id !== projectToDeleteId);
            localStorage.setItem('portfolio_projects', JSON.stringify(projects));
        }

        const modalEl = document.getElementById('deleteConfirmModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        if (modal) modal.hide();

        renderDashboardStats();
        renderProjectsTable();
    } catch (err) {
        console.error('Delete error:', err);
        alert('Failed to delete project: ' + err.message);
    }
}

/**
 * Handle Cover Image Selection
 */
function handleCoverImageSelect(e) {
    const file = e.target.files[0];
    if (file) {
        if (!file.type.startsWith('image/')) {
            e.target.value = '';
            alert('Please choose an image file for the project cover.');
            return;
        }
        if (tempCoverPreviewUrl) URL.revokeObjectURL(tempCoverPreviewUrl);
        tempCoverFile = file;
        tempCoverPreviewUrl = URL.createObjectURL(file);
        const img = document.getElementById('coverImagePreview');
        img.src = tempCoverPreviewUrl;
        img.style.display = 'block';
        document.getElementById('coverPreviewWrap').style.display = 'flex';
    }
}

/**
 * Handle Multiple Screenshot Uploads
 */
function handleGalleryUpload(e) {
    const files = Array.from(e.target.files);
    files.forEach((file, idx) => {
        if (!file.type.startsWith('image/')) return;
        tempGalleryList.push({
            key: `temp_${Date.now()}_${idx}`,
            file: file,
            title: `Screenshot ${tempGalleryList.length + 1}`,
            description: '',
            isNew: true,
            previewUrl: URL.createObjectURL(file)
        });
    });
    renderGalleryList();
    e.target.value = ''; // Reset input
}

function renderGalleryList() {
    const container = document.getElementById('galleryItemsList');
    container.innerHTML = '';

    if (!tempGalleryList.length) {
        container.innerHTML = '<div class="col-12"><div class="gallery-empty-hint"><i class="bi bi-images me-2"></i>No screenshots added. Select one or more images above to build this project gallery.</div></div>';
        return;
    }

    tempGalleryList.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'col-md-6 mb-3';
        card.innerHTML = `
            <div class="glass-card p-3 h-100">
                <div class="d-flex gap-3 align-items-start mb-2">
                    <img src="${item.previewUrl || ''}" class="rounded border" style="width: 70px; height: 50px; object-fit: cover;">
                    <div class="flex-grow-1">
                        <input type="text" class="form-control form-control-sm mb-1" placeholder="Image Title" value="${escapeHTML(item.title)}" onchange="updateGalleryItem(${index}, 'title', this.value)">
                        <input type="text" class="form-control form-control-sm" placeholder="Caption / Description" value="${escapeHTML(item.description)}" onchange="updateGalleryItem(${index}, 'description', this.value)">
                    </div>
                </div>
                <div class="d-flex justify-content-end gap-1">
                    <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="moveGalleryItem(${index}, -1)" ${index === 0 ? 'disabled' : ''} title="Move Up"><i class="bi bi-arrow-up"></i></button>
                    <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="moveGalleryItem(${index}, 1)" ${index === tempGalleryList.length - 1 ? 'disabled' : ''} title="Move Down"><i class="bi bi-arrow-down"></i></button>
                    <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2" onclick="removeGalleryItem(${index})" title="Delete"><i class="bi bi-trash"></i></button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function updateGalleryItem(index, field, value) {
    if (tempGalleryList[index]) {
        tempGalleryList[index][field] = value;
    }
}

function moveGalleryItem(index, offset) {
    const newIdx = index + offset;
    if (newIdx >= 0 && newIdx < tempGalleryList.length) {
        const temp = tempGalleryList[index];
        tempGalleryList[index] = tempGalleryList[newIdx];
        tempGalleryList[newIdx] = temp;
        renderGalleryList();
    }
}

function removeGalleryItem(index) {
    tempGalleryList.splice(index, 1);
    renderGalleryList();
}

/**
 * Dynamic Tag List Handlers (Tech, Features, Results)
 */
function addTechTag() {
    const input = document.getElementById('inputAddTech');
    const val = input.value.trim();
    if (val && !tempTechList.includes(val)) {
        tempTechList.push(val);
        input.value = '';
        renderTagLists();
    }
}

function removeTechTag(idx) {
    tempTechList.splice(idx, 1);
    renderTagLists();
}

function addFeatureItem() {
    const input = document.getElementById('inputAddFeature');
    const val = input.value.trim();
    if (val) {
        tempFeatureList.push(val);
        input.value = '';
        renderTagLists();
    }
}

function removeFeatureItem(idx) {
    tempFeatureList.splice(idx, 1);
    renderTagLists();
}

function addResultItem() {
    const input = document.getElementById('inputAddResult');
    const val = input.value.trim();
    if (val) {
        tempResultList.push(val);
        input.value = '';
        renderTagLists();
    }
}

function removeResultItem(idx) {
    tempResultList.splice(idx, 1);
    renderTagLists();
}

function renderTagLists() {
    // Tech tags
    const techBox = document.getElementById('techTagsBox');
    techBox.innerHTML = '';
    tempTechList.forEach((tech, i) => {
        techBox.innerHTML += `
            <span class="tag-badge">
                ${escapeHTML(tech)}
                <i class="bi bi-x remove-tag ms-1" onclick="removeTechTag(${i})"></i>
            </span>
        `;
    });

    // Features
    const featBox = document.getElementById('featuresListBox');
    featBox.innerHTML = '';
    tempFeatureList.forEach((feat, i) => {
        featBox.innerHTML += `
            <div class="d-flex align-items-center justify-content-between p-2 mb-1 bg-white rounded border small">
                <span>${escapeHTML(feat)}</span>
                <i class="bi bi-trash text-danger ms-2" style="cursor: pointer;" onclick="removeFeatureItem(${i})"></i>
            </div>
        `;
    });

    // Results
    const resBox = document.getElementById('resultsListBox');
    resBox.innerHTML = '';
    tempResultList.forEach((res, i) => {
        resBox.innerHTML += `
            <div class="d-flex align-items-center justify-content-between p-2 mb-1 bg-white rounded border small">
                <span>${escapeHTML(res)}</span>
                <i class="bi bi-trash text-danger ms-2" style="cursor: pointer;" onclick="removeResultItem(${i})"></i>
            </div>
        `;
    });
}

/**
 * Settings Management
 */
function loadAdminSettings() {
    const raw = localStorage.getItem('portfolio_settings');
    if (!raw) return;
    try {
        const s = JSON.parse(raw);
        document.getElementById('settingName').value = s.name || '';
        document.getElementById('settingTitle').value = s.title || '';
        document.getElementById('settingEmail').value = s.email || '';
        document.getElementById('settingPhone').value = s.phone || '';
        document.getElementById('settingLocation').value = s.location || '';
        document.getElementById('settingExp').value = s.experienceYears || '';
        document.getElementById('settingProjects').value = s.projectsCount || '';
        document.getElementById('settingClients').value = s.clientsCount || '';
        document.getElementById('settingBio').value = s.aboutText || '';
    } catch (e) {
        console.error('Settings load error:', e);
    }
}

function saveAdminSettings(e) {
    e.preventDefault();
    const settings = {
        name: document.getElementById('settingName').value,
        title: document.getElementById('settingTitle').value,
        email: document.getElementById('settingEmail').value,
        phone: document.getElementById('settingPhone').value,
        location: document.getElementById('settingLocation').value,
        experienceYears: document.getElementById('settingExp').value,
        projectsCount: document.getElementById('settingProjects').value,
        clientsCount: document.getElementById('settingClients').value,
        aboutText: document.getElementById('settingBio').value,
        shortBio: document.getElementById('settingBio').value.substring(0, 160) + '...'
    };

    localStorage.setItem('portfolio_settings', JSON.stringify(settings));
    alert('Global settings updated successfully!');
}

/**
 * ZIP EXPORT & BACKUP SYSTEM (JSZip + FileSaver.js)
 */

// 1. Single Project ZIP Export
async function exportSingleProjectZip(id) {
    if (typeof JSZip === 'undefined' || typeof saveAs === 'undefined') {
        alert('ZIP export libraries are loading. Please try again.');
        return;
    }

    const raw = localStorage.getItem('portfolio_projects');
    const projects = raw ? JSON.parse(raw) : [];
    const proj = projects.find(p => p.id === id);

    if (!proj) return;

    const zip = new JSZip();
    const folder = zip.folder(proj.slug || 'project');

    // Add project metadata JSON
    folder.file('project.json', JSON.stringify(proj, null, 2));

    // Images folder
    const imagesFolder = folder.folder('images');

    // Add cover image
    if (proj.coverImageKey) {
        const blob = await window.portfolioDB.getImage(proj.coverImageKey);
        if (blob) {
            imagesFolder.file('cover.jpg', blob);
        }
    }

    // Add gallery images
    if (proj.galleryImageKeys) {
        for (let i = 0; i < proj.galleryImageKeys.length; i++) {
            const item = proj.galleryImageKeys[i];
            const blob = await window.portfolioDB.getImage(item.key);
            if (blob) {
                imagesFolder.file(`screenshot-${String(i + 1).padStart(2, '0')}.jpg`, blob);
            }
        }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, `${proj.slug || 'project'}.zip`);
}

// 2. Export All Projects ZIP
async function exportAllProjectsZip() {
    if (typeof JSZip === 'undefined' || typeof saveAs === 'undefined') {
        alert('ZIP export libraries are loading. Please try again.');
        return;
    }

    const raw = localStorage.getItem('portfolio_projects');
    const projects = raw ? JSON.parse(raw) : [];

    if (projects.length === 0) {
        alert('No projects found to export.');
        return;
    }

    const zip = new JSZip();
    const rootFolder = zip.folder('all-projects');

    for (const proj of projects) {
        const folder = rootFolder.folder(proj.slug || proj.id);
        folder.file('project.json', JSON.stringify(proj, null, 2));

        const imagesFolder = folder.folder('images');
        if (proj.coverImageKey) {
            const blob = await window.portfolioDB.getImage(proj.coverImageKey);
            if (blob) {
                imagesFolder.file('cover.jpg', blob);
            }
        }

        if (proj.galleryImageKeys) {
            for (let i = 0; i < proj.galleryImageKeys.length; i++) {
                const item = proj.galleryImageKeys[i];
                const blob = await window.portfolioDB.getImage(item.key);
                if (blob) {
                    imagesFolder.file(`screenshot-${String(i + 1).padStart(2, '0')}.jpg`, blob);
                }
            }
        }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, `all-projects-${new Date().toISOString().slice(0, 10)}.zip`);
}

// 2. Complete Portfolio Backup Export
async function exportCompletePortfolioBackup() {
    if (typeof JSZip === 'undefined' || typeof saveAs === 'undefined') {
        alert('ZIP export libraries are loading. Please try again.');
        return;
    }

    const zip = new JSZip();
    const backupFolder = zip.folder('portfolio-backup');

    // Add all localStorage datasets
    const projects = localStorage.getItem('portfolio_projects') || '[]';
    const settings = localStorage.getItem('portfolio_settings') || '{}';
    const skills = localStorage.getItem('portfolio_skills') || '[]';
    const experience = localStorage.getItem('portfolio_experience') || '[]';

    backupFolder.file('projects.json', projects);
    backupFolder.file('settings.json', settings);
    backupFolder.file('skills.json', skills);
    backupFolder.file('experience.json', experience);

    // Add all IndexedDB images
    const imagesFolder = backupFolder.folder('images');
    const allImages = await window.portfolioDB.getAllImages();

    for (const [key, blob] of Object.entries(allImages)) {
        if (blob instanceof Blob) {
            imagesFolder.file(`${key}.bin`, blob);
        }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, `portfolio-backup-${new Date().toISOString().slice(0, 10)}.zip`);
}

// 3. Import Portfolio Backup
async function importPortfolioBackup(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!confirm('Importing a backup will merge and update your portfolio data. Continue?')) {
        e.target.value = '';
        return;
    }

    try {
        const zip = await JSZip.loadAsync(file);

        // Find folder prefix if nested
        let prefix = '';
        zip.forEach((path) => {
            if (path.includes('projects.json') && !prefix) {
                prefix = path.replace('projects.json', '');
            }
        });

        // 1. Restore projects.json
        const projFile = zip.file(prefix + 'projects.json');
        if (projFile) {
            const content = await projFile.async('string');
            localStorage.setItem('portfolio_projects', content);
        }

        // 2. Restore settings.json
        const setFile = zip.file(prefix + 'settings.json');
        if (setFile) {
            const content = await setFile.async('string');
            localStorage.setItem('portfolio_settings', content);
        }

        // 3. Restore skills & experience
        const sklFile = zip.file(prefix + 'skills.json');
        if (sklFile) {
            const content = await sklFile.async('string');
            localStorage.setItem('portfolio_skills', content);
        }
        const expFile = zip.file(prefix + 'experience.json');
        if (expFile) {
            const content = await expFile.async('string');
            localStorage.setItem('portfolio_experience', content);
        }

        // 4. Restore Images into IndexedDB
        let restoredImages = 0;
        const promises = [];
        zip.forEach((relativePath, zipEntry) => {
            if (relativePath.includes('images/') && !zipEntry.dir) {
                const filename = relativePath.split('/').pop();
                const key = filename.replace(/\.(bin|jpg|jpeg|png)$/, '');
                promises.push(
                    zipEntry.async('blob').then(async (blob) => {
                        await window.portfolioDB.saveImage(key, blob);
                        restoredImages++;
                    })
                );
            }
        });

        await Promise.all(promises);

        alert(`Portfolio restored successfully! (${restoredImages} images imported)`);
        window.location.reload();
    } catch (err) {
        console.error('Import error:', err);
        alert('Failed to import backup: ' + err.message);
    } finally {
        e.target.value = '';
    }
}

/**
 * Event Listeners Setup
 */
function setupAdminEvents() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.onsubmit = handleLogin;

    // Project Form
    const projForm = document.getElementById('projectForm');
    if (projForm) projForm.onsubmit = handleProjectSubmit;

    // Cover image file change
    const coverInput = document.getElementById('projCoverFile');
    if (coverInput) coverInput.onchange = handleCoverImageSelect;

    // Multi-screenshot upload
    const galleryInput = document.getElementById('projGalleryFiles');
    if (galleryInput) galleryInput.onchange = handleGalleryUpload;

    // Settings Form
    const setForm = document.getElementById('settingsForm');
    if (setForm) setForm.onsubmit = saveAdminSettings;

    // Backup Export & Import
    const backupBtn = document.getElementById('btnExportBackup');
    if (backupBtn) backupBtn.onclick = exportCompletePortfolioBackup;

    const allProjectsBtn = document.getElementById('btnExportAllProjects');
    if (allProjectsBtn) allProjectsBtn.onclick = exportAllProjectsZip;

    const importInput = document.getElementById('inputImportBackup');
    if (importInput) importInput.onchange = importPortfolioBackup;

    // Search filter
    const searchInput = document.getElementById('tableSearchInput');
    if (searchInput) {
        searchInput.oninput = (e) => renderProjectsTable(e.target.value);
    }

    // Auto-generate slug from name
    const nameInput = document.getElementById('projName');
    const slugInput = document.getElementById('projSlug');
    if (nameInput && slugInput) {
        nameInput.oninput = () => {
            if (!currentEditId) {
                slugInput.value = nameInput.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            }
        };
    }
}
