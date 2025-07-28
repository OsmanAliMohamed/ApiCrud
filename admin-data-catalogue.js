// Navigation setup - Updated to include Source Type, SubDomain, AssetType, and DataCollection with full localization
$(document).ready(function() {
    $($(".navbar-nav")[1]).append(`
        <li class="open">
            <a class="pointer" data-toggle="dropdown" aria-expanded="true">
                <em class="icon-database small"></em>
                <span resource-key="adminDataCatalogue">Admin Data Catalogue</span>
                <div class="arrow arrow--down"></div>
            </a>
            <ul class="dropdown-menu animated fadeIn" name="AdminDataCatalogue">
                <li><a href="#domains"><span resource-key="domain">Domains</span></a></li>
                <li><a href="#subdomains"><span resource-key="subDomains">SubDomains</span></a></li>
                <li><a href="#tags"><span resource-key="tags">Tags</span></a></li>
                <li><a href="#sourcetypes"><span resource-key="sourceTypes">Source Type</span></a></li>
                <li><a href="#assettypes"><span resource-key="assetTypes">Asset Types</span></a></li>
                <li><a href="#dataformats"><span resource-key="dataFormats">Data Formats</span></a></li>
                <li><a href="#datacollections"><span resource-key="dataCollections">Data Collections</span></a></li>
            </ul>
        </li>
    `);
    translateDOMElements();
});

function translateDOMElements() {
    const elements = document.querySelectorAll('[resource-key]');
    elements.forEach(element => {
        const key = element.getAttribute('resource-key');
        if (key) {
            const translatedText = Common.translate(key);
            if (element.tagName.toLowerCase() === 'label') {
                element.innerText = translatedText;
            } else if (element.tagName.toLowerCase() === 'input' && element.type === 'submit') {
                element.value = translatedText;
            } else {
                element.innerText = translatedText;
            }
        }
    });
}

// Utility functions
function renderContent(html) {
    const wrapper = document.querySelector(".content-wrapper");
    if (wrapper) wrapper.innerHTML = html;
}

function loadScripts(scripts, callback) {
    let loaded = 0;
    scripts.forEach(src => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => {
            loaded++;
            if (loaded === scripts.length && callback) callback();
        };
        script.onerror = () => {
            console.error(`Failed to load script: ${src}`);
            loaded++;
            if (loaded === scripts.length && callback) callback();
        };
        document.body.appendChild(script);
    });
}

// DOMAIN API Functions
async function fetchDomains() {
    try {
        const response = await $.ajax({
            url: 'https://localhost:7174/api/Domain',
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error('Error fetching domains:', error);
        return [];
    }
}

async function fetchDomainById(id) {
    try {
        const response = await $.ajax({
            url: `https://localhost:7174/api/Domain/${id}`,
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error(`Error fetching domain with ID ${id}:`, error);
        return null;
    }
}

async function saveDomainToApi(domain) {
    try {
        const response = await $.ajax({
            url: domain.id ? `https://localhost:7174/api/Domain/${domain.id}` : 'https://localhost:7174/api/Domain',
            method: domain.id ? 'PUT' : 'POST',
            contentType: 'application/json',
            data: JSON.stringify(domain)
        });
        return response;
    } catch (error) {
        console.error('Error saving domain:', error);
        return null;
    }
}

async function deleteDomainFromApi(id) {
    try {
        await $.ajax({
            url: `https://localhost:7174/api/Domain/${id}`,
            method: 'DELETE'
        });
        return true;
    } catch (error) {
        console.error('Error deleting domain:', error);
        return false;
    }
}

// TAG API Functions
async function fetchTags() {
    try {
        const response = await $.ajax({
            url: 'https://localhost:7174/api/Tag',
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error('Error fetching tags:', error);
        return [];
    }
}

async function fetchTagById(id) {
    try {
        const response = await $.ajax({
            url: `https://localhost:7174/api/Tag/${id}`,
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error(`Error fetching tag with ID ${id}:`, error);
        return null;
    }
}

async function saveTagToApi(tag) {
    try {
        const response = await $.ajax({
            url: tag.id ? `https://localhost:7174/api/Tag/${tag.id}` : 'https://localhost:7174/api/Tag',
            method: tag.id ? 'PUT' : 'POST',
            contentType: 'application/json',
            data: JSON.stringify(tag)
        });
        return response;
    } catch (error) {
        console.error('Error saving tag:', error);
        return null;
    }
}

async function deleteTagFromApi(id) {
    try {
        await $.ajax({
            url: `https://localhost:7174/api/Tag/${id}`,
            method: 'DELETE'
        });
        return true;
    } catch (error) {
        console.error('Error deleting tag:', error);
        return false;
    }
}

// SOURCE TYPE API Functions
async function fetchSourceTypes() {
    try {
        const response = await $.ajax({
            url: 'https://localhost:7174/api/SourceType',
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error('Error fetching source types:', error);
        return [];
    }
}

async function fetchSourceTypeById(id) {
    try {
        const response = await $.ajax({
            url: `https://localhost:7174/api/SourceType/${id}`,
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error(`Error fetching source type with ID ${id}:`, error);
        return null;
    }
}

async function saveSourceTypeToApi(sourceType) {
    try {
        const response = await $.ajax({
            url: sourceType.id ? `https://localhost:7174/api/SourceType/${sourceType.id}` : 'https://localhost:7174/api/SourceType',
            method: sourceType.id ? 'PUT' : 'POST',
            contentType: 'application/json',
            data: JSON.stringify(sourceType)
        });
        return response;
    } catch (error) {
        console.error('Error saving source type:', error);
        return null;
    }
}

async function deleteSourceTypeFromApi(id) {
    try {
        await $.ajax({
            url: `https://localhost:7174/api/SourceType/${id}`,
            method: 'DELETE'
        });
        return true;
    } catch (error) {
        console.error('Error deleting source type:', error);
        return false;
    }
}

// SUBDOMAIN API Functions
async function fetchSubDomains() {
    try {
        const response = await $.ajax({
            url: 'https://localhost:7174/api/SubDomain',
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error('Error fetching subdomains:', error);
        return [];
    }
}

async function fetchSubDomainById(id) {
    try {
        const response = await $.ajax({
            url: `https://localhost:7174/api/SubDomain/${id}`,
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error(`Error fetching subdomain with ID ${id}:`, error);
        return null;
    }
}

async function saveSubDomainToApi(subDomain) {
    try {
        const response = await $.ajax({
            url: subDomain.id ? `https://localhost:7174/api/SubDomain/${subDomain.id}` : 'https://localhost:7174/api/SubDomain',
            method: subDomain.id ? 'PUT' : 'POST',
            contentType: 'application/json',
            data: JSON.stringify(subDomain)
        });
        return response;
    } catch (error) {
        console.error('Error saving subdomain:', error);
        return null;
    }
}

async function deleteSubDomainFromApi(id) {
    try {
        await $.ajax({
            url: `https://localhost:7174/api/SubDomain/${id}`,
            method: 'DELETE'
        });
        return true;
    } catch (error) {
        console.error('Error deleting subdomain:', error);
        return false;
    }
}

// ASSET TYPE API Functions
async function fetchAssetTypes() {
    try {
        const response = await $.ajax({
            url: 'https://localhost:7174/api/AssetType',
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error('Error fetching asset types:', error);
        return [];
    }
}

async function fetchAssetTypeById(id) {
    try {
        const response = await $.ajax({
            url: `https://localhost:7174/api/AssetType/${id}`,
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error(`Error fetching asset type with ID ${id}:`, error);
        return null;
    }
}

async function saveAssetTypeToApi(assetType) {
    try {
        const response = await $.ajax({
            url: assetType.id ? `https://localhost:7174/api/AssetType/${assetType.id}` : 'https://localhost:7174/api/AssetType',
            method: assetType.id ? 'PUT' : 'POST',
            contentType: 'application/json',
            data: JSON.stringify(assetType)
        });
        return response;
    } catch (error) {
        console.error('Error saving asset type:', error);
        return null;
    }
}

async function deleteAssetTypeFromApi(id) {
    try {
        await $.ajax({
            url: `https://localhost:7174/api/AssetType/${id}`,
            method: 'DELETE'
        });
        return true;
    } catch (error) {
        console.error('Error deleting asset type:', error);
        return false;
    }
}

// DATA FORMAT API Functions
async function fetchDataFormats() {
    try {
        const response = await $.ajax({
            url: 'https://localhost:7174/api/DataFormat',
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error('Error fetching data formats:', error);
        return [];
    }
}

async function fetchDataFormatById(id) {
    try {
        const response = await $.ajax({
            url: `https://localhost:7174/api/DataFormat/${id}`,
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error(`Error fetching data format with ID ${id}:`, error);
        return null;
    }
}

async function saveDataFormatToApi(dataFormat) {
    try {
        const response = await $.ajax({
            url: dataFormat.id ? `https://localhost:7174/api/DataFormat/${dataFormat.id}` : 'https://localhost:7174/api/DataFormat',
            method: dataFormat.id ? 'PUT' : 'POST',
            contentType: 'application/json',
            data: JSON.stringify(dataFormat)
        });
        return response;
    } catch (error) {
        console.error('Error saving data format:', error);
        return null;
    }
}

async function deleteDataFormatFromApi(id) {
    try {
        await $.ajax({
            url: `https://localhost:7174/api/DataFormat/${id}`,
            method: 'DELETE'
        });
        return true;
    } catch (error) {
        console.error('Error deleting data format:', error);
        return false;
    }
}

// DATA COLLECTION API Functions
async function fetchDataCollections() {
    try {
        const response = await $.ajax({
            url: 'https://localhost:7174/api/DataCollection',
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error('Error fetching data collections:', error);
        return [];
    }
}

async function fetchDataCollectionById(id) {
    try {
        const response = await $.ajax({
            url: `https://localhost:7174/api/DataCollection/${id}`,
            method: 'GET',
            dataType: 'json'
        });
        return response;
    } catch (error) {
        console.error(`Error fetching data collection with ID ${id}:`, error);
        return null;
    }
}

async function saveDataCollectionToApi(dataCollection) {
    try {
        const response = await $.ajax({
            url: dataCollection.id ? `https://localhost:7174/api/DataCollection/${dataCollection.id}` : 'https://localhost:7174/api/DataCollection',
            method: dataCollection.id ? 'PUT' : 'POST',
            contentType: 'application/json',
            data: JSON.stringify(dataCollection)
        });
        return response;
    } catch (error) {
        console.error('Error saving data collection:', error);
        return null;
    }
}

async function deleteDataCollectionFromApi(id) {
    try {
        await $.ajax({
            url: `https://localhost:7174/api/DataCollection/${id}`,
            method: 'DELETE'
        });
        return true;
    } catch (error) {
        console.error('Error deleting data collection:', error);
        return false;
    }
}

// Generic page rendering function with updated styling
async function renderManagementPage(title, entityType, data, fetchFunction, saveFunction, deleteFunction, fetchByIdFunction) {
    // Fetch domains for SubDomain dropdown
    let domainOptions = '';
    if (entityType === "SubDomain") {
        const domains = await fetchDomains();
        domainOptions = domains.map(domain => `<option value="${domain.id}">${domain.name}</option>`).join('');
    }

    let html = `
        <div style="padding: 24px; background-color: #f8f9fa; min-height: 100vh;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <h2 style="color: #868e96; margin: 0; font-weight: 400; font-size: 24px;">${title}</h2>
                <div>
                    <button id="btnNew${entityType}" class="btn" style="background-color: #20c997; color: white; border: none; padding: 8px 16px; border-radius: 4px; font-weight: 500; margin-left: 8px;">
                        <em class="fa fa-plus" style="margin-right: 6px;"></em> New
                    </button>
                </div>
            </div>

            <!-- Search Panel -->
            <div style="background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); margin-bottom: 20px;">
                <div style="padding: 16px 20px; border-bottom: 1px solid #e9ecef; display: flex; justify-content: space-between; align-items: center;">
                    <span style="color: #495057; font-weight: 500;" resource-key="search">Search</span>
                    <span id="collapseIcon" data-target="#collapsePanel" class="clickable" style="cursor: pointer;">
                        <i class="fa fa-angle-up fa-lg" style="color: #6c757d;"></i>
                    </span>
                </div>
                <div id="collapsePanel" style="padding: 20px;">
                    <div style="display: flex; gap: 16px; align-items: end;">
                        <div style="flex: 1; max-width: 300px;">
                            <label style="display: block; margin-bottom: 6px; color: #495057; font-weight: 500; font-size: 14px;">Name</label>
                            <input type="text" id="txtSearchName" style="width: 100%; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 4px; font-size: 14px;" autocomplete="off" tabindex="1">
                        </div>
                        <div style="display: flex; gap: 8px;">
                            <button id="btnSearch" tabindex="2" type="button" style="background-color: #20c997; color: white; border: none; padding: 8px 20px; border-radius: 4px; font-weight: 500; cursor: pointer;" resource-key="search">Search</button>
                            <button id="btnClear" tabindex="3" type="button" style="background-color: #6c757d; color: white; border: none; padding: 8px 20px; border-radius: 4px; font-weight: 500; cursor: pointer;" resource-key="clear">Clear</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Results Table -->
            <div style="background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid #e9ecef;">
                    <div style="display: flex; align-items: center;">
                        <input type="checkbox" id="selectAll" style="margin-right: 8px;">
                        <span style="color: #6c757d; font-size: 14px;">Select All</span>
                    </div>
                    <button id="btnDeleteSelected" style="background-color: #dc3545; color: white; border: none; padding: 6px 12px; border-radius: 4px; font-size: 14px; display: none; cursor: pointer;">
                        <em class="fa fa-trash" style="margin-right: 4px;"></em> Delete
                    </button>
                </div>
                
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead style="background-color: #f8f9fa;">
                            <tr>
                                <th style="width: 40px; padding: 12px 20px; text-align: left; border-bottom: 1px solid #e9ecef;"></th>
                                <th style="padding: 12px 20px; text-align: left; font-weight: 500; color: #495057; font-size: 14px; border-bottom: 1px solid #e9ecef;" resource-key="nameHeader">Name</th>
                                ${entityType === "SubDomain" ? '<th style="padding: 12px 20px; text-align: left; font-weight: 500; color: #495057; font-size: 14px; border-bottom: 1px solid #e9ecef;" resource-key="domainHeader">Domain</th>' : ''}
                                ${entityType !== "SubDomain" ? '<th style="padding: 12px 20px; text-align: left; font-weight: 500; color: #495057; font-size: 14px; border-bottom: 1px solid #e9ecef;" resource-key="descriptionHeader">Description</th>' : ''}
                                <th style="padding: 12px 20px; text-align: center; font-weight: 500; color: #495057; font-size: 14px; border-bottom: 1px solid #e9ecef;">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="entityTableBody">
                        </tbody>
                    </table>
                </div>
                
                <div id="noDataMessage" style="text-align: center; padding: 60px 20px; color: #6c757d; display: none;">
                    No data available in table
                </div>
                
                <div style="padding: 16px 20px; border-top: 1px solid #e9ecef; color: #6c757d; font-size: 14px; display: flex; justify-content: space-between; align-items: center;">
                    <span id="tableInfo">Showing 0 to 0 of 0 entries</span>
                    <div id="pagination" style="display: flex; align-items: center; gap: 8px;">
                        <button id="prevPage" style="background-color: #f8f9fa; color: #6c757d; border: 1px solid #dee2e6; padding: 6px 12px; border-radius: 4px; cursor: pointer;" disabled>Previous</button>
                        <span id="pageInfo" style="margin: 0 12px; font-size: 14px;"></span>
                        <button id="nextPage" style="background-color: #f8f9fa; color: #6c757d; border: 1px solid #dee2e6; padding: 6px 12px; border-radius: 4px; cursor: pointer;" disabled>Next</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal -->
        <div id="entityModal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1050;">
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; border-radius: 8px; width: 500px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                <div style="padding: 20px; border-bottom: 1px solid #e9ecef; display: flex; justify-content: space-between; align-items: center;">
                    <h5 id="modalTitle" style="margin: 0; color: #495057; font-weight: 500;">New ${title.slice(0, -1)}</h5>
                    <button id="closeModal" style="background: none; border: none; font-size: 24px; color: #6c757d; cursor: pointer; padding: 0;">×</button>
                </div>
                
                <div style="padding: 24px;">
                    <input type="hidden" id="entityId" />
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 6px; color: #495057; font-weight: 500; font-size: 14px;">Name <span style="color: #dc3545;">*</span></label>
                        <input type="text" id="entityName" style="width: 100%; padding: 10px 12px; border: 1px solid #ced4da; border-radius: 4px; font-size: 14px;" />
                    </div>
                    
                    ${entityType === "SubDomain" ? `
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 6px; color: #495057; font-weight: 500; font-size: 14px;">Domain <span style="color: #dc3545;">*</span></label>
                        <select id="entityDomainId" style="width: 100%; padding: 10px 12px; border: 1px solid #ced4da; border-radius: 4px; font-size: 14px;">
                            <option value="">Select a domain...</option>
                            ${domainOptions}
                        </select>
                    </div>
                    ` : `
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 6px; color: #495057; font-weight: 500; font-size: 14px;">Description</label>
                        <input type="text" id="entityDescription" style="width: 100%; padding: 10px 12px; border: 1px solid #ced4da; border-radius: 4px; font-size: 14px;" />
                    </div>
                    `}
                    
                    <div style="color: #6c757d; font-size: 12px; margin-bottom: 20px;">
                        * Required fields
                    </div>
                </div>
                
                <div style="padding: 16px 24px; border-top: 1px solid #e9ecef; text-align: right; background-color: #f8f9fa; border-radius: 0 0 8px 8px;">
                    <button id="cancelBtn" style="background-color: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 4px; margin-right: 8px; cursor: pointer;">Cancel</button>
                    <button id="saveBtn" style="background-color: #28a745; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Save</button>
                </div>
            </div>
        </div>
    `;
    
    renderContent(html);
    
    // Store current context
    window.currentContext = {
        entityType,
        data,
        fetchFunction,
        saveFunction,
        deleteFunction,
        fetchByIdFunction,
        title
    };
    
    initializePagination(data);
    bindEvents();
    
    // Add collapsible panel functionality
    document.getElementById("collapseIcon").addEventListener("click", () => {
        const panel = document.getElementById("collapsePanel");
        const icon = document.getElementById("collapseIcon").querySelector("i");
        if (panel.style.display === "none" || panel.style.display === "") {
            panel.style.display = "block";
            icon.className = "fa fa-angle-up fa-lg";
        } else {
            panel.style.display = "none";
            icon.className = "fa fa-angle-down fa-lg";
        }
    });
}

// Domains page
async function renderDomainsPage() {
    translateDOMElements();
    const domains = await fetchDomains();
    renderManagementPage("Domains", "Domain", domains, fetchDomains, saveDomainToApi, deleteDomainFromApi, fetchDomainById);
}

// Tags page
async function renderTagsPage() {
    const tags = await fetchTags();
    renderManagementPage("Tags", "Tag", tags, fetchTags, saveTagToApi, deleteTagFromApi, fetchTagById);
}

// Source Types page
async function renderSourceTypesPage() {
    const sourceTypes = await fetchSourceTypes();
    renderManagementPage("Source Type", "SourceType", sourceTypes, fetchSourceTypes, saveSourceTypeToApi, deleteSourceTypeFromApi, fetchSourceTypeById);
}

// SubDomains page
async function renderSubDomainsPage() {
    const subDomains = await fetchSubDomains();
    // Fetch domains to get domain names for display
    const domains = await fetchDomains();
    
    // Map domain names to subdomains for display
    const subDomainsWithDomainNames = subDomains.map(subDomain => {
        const domain = domains.find(d => d.id === subDomain.domainId);
        return {
            ...subDomain,
            domainName: domain ? domain.name : 'Unknown Domain'
        };
    });
    
    renderManagementPage("SubDomains", "SubDomain", subDomainsWithDomainNames, fetchSubDomains, saveSubDomainToApi, deleteSubDomainFromApi, fetchSubDomainById);
}

// Asset Types page
async function renderAssetTypesPage() {
    translateDOMElements();
    const assetTypes = await fetchAssetTypes();
    renderManagementPage("Asset Types", "AssetType", assetTypes, fetchAssetTypes, saveAssetTypeToApi, deleteAssetTypeFromApi, fetchAssetTypeById);
}

// Data Formats page
async function renderDataFormatsPage() {
    translateDOMElements();
    const dataFormats = await fetchDataFormats();
    renderManagementPage("Data Formats", "DataFormat", dataFormats, fetchDataFormats, saveDataFormatToApi, deleteDataFormatFromApi, fetchDataFormatById);
}

// Data Collections page
async function renderDataCollectionsPage() {
    translateDOMElements();
    const dataCollections = await fetchDataCollections();
    renderManagementPage("Data Collections", "DataCollection", dataCollections, fetchDataCollections, saveDataCollectionToApi, deleteDataCollectionFromApi, fetchDataCollectionById);
}

// Pagination function
function initializePagination(data) {
    const itemsPerPage = 5;
    let currentPage = 1;

    function renderTablePage() {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const paginatedData = data.slice(start, end);

        renderTable(paginatedData);
        updatePaginationInfo();
    }

    function updatePaginationInfo() {
        const totalPages = Math.ceil(data.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage + 1;
        const endIndex = Math.min(currentPage * itemsPerPage, data.length);
        
        if (data.length === 0) {
            document.getElementById("tableInfo").textContent = "Showing 0 to 0 of 0 entries";
            document.getElementById("pageInfo").textContent = "";
            document.getElementById("noDataMessage").style.display = "block";
            document.getElementById("pagination").style.display = "none";
        } else {
            document.getElementById("tableInfo").textContent = `Showing ${startIndex} to ${endIndex} of ${data.length} entries`;
            document.getElementById("pageInfo").textContent = `Page ${currentPage} of ${totalPages}`;
            document.getElementById("noDataMessage").style.display = "none";
            document.getElementById("pagination").style.display = "flex";
        }

        const prevButton = document.getElementById("prevPage");
        const nextButton = document.getElementById("nextPage");
        
        if (prevButton) {
            prevButton.disabled = currentPage === 1;
            prevButton.style.opacity = currentPage === 1 ? "0.5" : "1";
        }
        
        if (nextButton) {
            nextButton.disabled = currentPage === totalPages || data.length === 0;
            nextButton.style.opacity = (currentPage === totalPages || data.length === 0) ? "0.5" : "1";
        }
    }

    document.getElementById("prevPage").addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderTablePage();
        }
    });

    document.getElementById("nextPage").addEventListener("click", () => {
        const totalPages = Math.ceil(data.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderTablePage();
        }
    });

    renderTablePage();
}

// Render table with updated styling
function renderTable(data) {
    const tbody = document.getElementById("entityTableBody");
    if (!tbody) return;
    
    if (data.length === 0) {
        tbody.innerHTML = "";
        document.getElementById("noDataMessage").style.display = "block";
        return;
    }
    
    document.getElementById("noDataMessage").style.display = "none";
    
    const { entityType } = window.currentContext;
    tbody.innerHTML = data.map(item => `
        <tr style="border-bottom: 1px solid #e9ecef;">
            <td style="padding: 16px 20px;">
                <input type="checkbox" class="row-select" data-id="${item.id}">
            </td>
            <td style="padding: 16px 20px; font-weight: 400; color: #495057; font-size: 14px;">${item.name || ''}</td>
            ${entityType === "SubDomain" 
                ? `<td style="padding: 16px 20px; color: #6c757d; font-size: 14px;">${item.domainName || ''}</td>`
                : `<td style="padding: 16px 20px; color: #6c757d; font-size: 14px;">${item.description || ''}</td>`
            }
            <td style="padding: 16px 20px; text-align: center;">
                <button class="btn btn-edit" data-id="${item.id}" title="Edit" style="background: none; border: none; color: #6c757d; margin-right: 8px; cursor: pointer; padding: 4px;">
                    <em class="fa fa-edit" style="font-size: 16px;"></em>
                </button>
                <button class="btn btn-delete" data-id="${item.id}" title="Delete" style="background: none; border: none; color: #6c757d; cursor: pointer; padding: 4px;">
                    <em class="fa fa-trash" style="font-size: 16px;"></em>
                </button>
            </td>
        </tr>
    `).join('');
}

// Bind events
function bindEvents() {
    const { entityType, fetchFunction, saveFunction, deleteFunction, fetchByIdFunction, title } = window.currentContext;
    
    // Search functionality
    document.getElementById("btnSearch").addEventListener("click", async () => {
        const searchTerm = document.getElementById("txtSearchName").value.toLowerCase().trim();
        let data = await fetchFunction();
        
        // For SubDomains, we need to get domain names for search
        if (entityType === "SubDomain") {
            const domains = await fetchDomains();
            data = data.map(subDomain => {
                const domain = domains.find(d => d.id === subDomain.domainId);
                return {
                    ...subDomain,
                    domainName: domain ? domain.name : 'Unknown Domain'
                };
            });
        }
        
        const filteredData = searchTerm === "" ? data : data.filter(item => 
            (item.name || "").toLowerCase().includes(searchTerm) || 
            (item.description || "").toLowerCase().includes(searchTerm) ||
            (item.domainName || "").toLowerCase().includes(searchTerm)
        );
        initializePagination(filteredData);
        updateTableInfo(filteredData);
    });
    
    // Clear search
    document.getElementById("btnClear").addEventListener("click", async () => {
        document.getElementById("txtSearchName").value = "";
        let data = await fetchFunction();
        
        // For SubDomains, we need to get domain names
        if (entityType === "SubDomain") {
            const domains = await fetchDomains();
            data = data.map(subDomain => {
                const domain = domains.find(d => d.id === subDomain.domainId);
                return {
                    ...subDomain,
                    domainName: domain ? domain.name : 'Unknown Domain'
                };
            });
        }
        
        initializePagination(data);
        updateTableInfo(data);
    });
    
    // New entity
    document.getElementById(`btnNew${entityType}`).addEventListener("click", () => {
        clearModalForm();
        document.getElementById("modalTitle").textContent = `New ${title.slice(0, -1)}`;
        document.getElementById("entityModal").style.display = "block";
    });
    
    // Close modal
    document.getElementById("closeModal").addEventListener("click", () => {
        document.getElementById("entityModal").style.display = "none";
    });
    
    document.getElementById("cancelBtn").addEventListener("click", () => {
        document.getElementById("entityModal").style.display = "none";
    });
    
    // Save entity
    document.getElementById("saveBtn").addEventListener("click", async () => {
        await saveEntity();
    });
    
    // Row selection
    document.getElementById("selectAll").addEventListener("change", (e) => {
        const checkboxes = document.querySelectorAll(".row-select");
        checkboxes.forEach(cb => cb.checked = e.target.checked);
        toggleDeleteButton();
    });
    
    // Individual row selection
    document.addEventListener("change", (e) => {
        if (e.target.classList.contains("row-select")) {
            toggleDeleteButton();
        }
    });
    
    // Delete selected
    document.getElementById("btnDeleteSelected").addEventListener("click", async () => {
        const selectedIds = Array.from(document.querySelectorAll(".row-select:checked"))
            .map(cb => parseInt(cb.dataset.id));
        
        if (selectedIds.length > 0) {
            if (confirm(`Are you sure you want to delete ${selectedIds.length} item(s)?`)) {
                for (const id of selectedIds) {
                    const success = await deleteFunction(id);
                    if (success) {
                        Common.showScreenSuccessMsg(`${title.slice(0, -1)} deleted successfully.`);
                    }
                }
                let data = await fetchFunction();
                
                // For SubDomains, we need to get domain names
                if (entityType === "SubDomain") {
                    const domains = await fetchDomains();
                    data = data.map(subDomain => {
                        const domain = domains.find(d => d.id === subDomain.domainId);
                        return {
                            ...subDomain,
                            domainName: domain ? domain.name : 'Unknown Domain'
                        };
                    });
                }
                
                initializePagination(data);
                updateTableInfo(data);
                toggleDeleteButton();
            }
        }
    });
    
    // Edit and Delete buttons (event delegation)
    document.getElementById("entityTableBody").addEventListener("click", async (e) => {
        if (e.target.closest(".btn-edit")) {
            const id = parseInt(e.target.closest(".btn-edit").dataset.id);
            await editEntity(id);
        }
        
        if (e.target.closest(".btn-delete")) {
            const id = parseInt(e.target.closest(".btn-delete").dataset.id);
            if (confirm(`Are you sure you want to delete this ${title.slice(0, -1).toLowerCase()}?`)) {
                const success = await deleteFunction(id);
                if (success) {
                    Common.showScreenSuccessMsg(`${title.slice(0, -1)} deleted successfully.`);
                    let data = await fetchFunction();
                    
                    // For SubDomains, we need to get domain names
                    if (entityType === "SubDomain") {
                        const domains = await fetchDomains();
                        data = data.map(subDomain => {
                            const domain = domains.find(d => d.id === subDomain.domainId);
                            return {
                                ...subDomain,
                                domainName: domain ? domain.name : 'Unknown Domain'
                            };
                        });
                    }
                    
                    initializePagination(data);
                    updateTableInfo(data);
                }
            }
        }
    });
}

function clearModalForm() {
    document.getElementById("entityId").value = "";
    document.getElementById("entityName").value = "";
    if (document.getElementById("entityDescription")) {
        document.getElementById("entityDescription").value = "";
    }
    if (document.getElementById("entityDomainId")) {
        document.getElementById("entityDomainId").value = "";
    }
}

async function editEntity(id) {
    const { fetchByIdFunction, entityType } = window.currentContext;
    const entity = await fetchByIdFunction(id);
    if (!entity) return;
    
    document.getElementById("entityId").value = entity.id;
    document.getElementById("entityName").value = entity.name || "";
    if (document.getElementById("entityDescription")) {
        document.getElementById("entityDescription").value = entity.description || "";
    }
    if (document.getElementById("entityDomainId")) {
        document.getElementById("entityDomainId").value = entity.domainId || "";
    }
    
    document.getElementById("modalTitle").textContent = `Edit ${window.currentContext.title.slice(0, -1)}`;
    document.getElementById("entityModal").style.display = "block";
}

async function saveEntity() {
    const { saveFunction, fetchFunction, entityType, title } = window.currentContext;
    const id = document.getElementById("entityId").value;
    const name = document.getElementById("entityName").value.trim();
    const description = document.getElementById("entityDescription") ? document.getElementById("entityDescription").value.trim() : "";
    const domainId = document.getElementById("entityDomainId") ? document.getElementById("entityDomainId").value : "";
    
    // Validation
    if (!name) {
        alert("Name is required");
        return;
    }
    if (entityType === "SubDomain" && !domainId) {
        alert("Domain is required");
        return;
    }
    
    // Construct entity object
    let entity;
    if (entityType === "Domain") {
        entity = {
            id: id ? parseInt(id) : 0,
            name: name,
            description: description || (id ? undefined : "No description"),
        };
    } else if (entityType === "Tag") {
        entity = {
            id: id ? parseInt(id) : 0,
            name: name,
            description: description || (id ? undefined : "New tag description")
        };
    } else if (entityType === "SourceType") {
        entity = {
            id: id ? parseInt(id) : 0,
            name: name,
            description: description || (id ? undefined : "New source type description")
        };
    } else if (entityType === "SubDomain") {
        entity = {
            id: id ? parseInt(id) : 0,
            name: name,
            domainId: parseInt(domainId)
        };
    } else if (entityType === "AssetType") {
        entity = {
            id: id ? parseInt(id) : 0,
            name: name,
            description: description || (id ? undefined : "New asset type description")
        };
    } else if (entityType === "DataFormat") {
        entity = {
            id: id ? parseInt(id) : 0,
            name: name,
            description: description || (id ? undefined : "New data format description")
        };
    } else if (entityType === "DataCollection") {
        entity = {
            id: id ? parseInt(id) : 0,
            name: name,
            description: description || (id ? undefined : "New data collection description")
        };
    }
    
    const savedEntity = await saveFunction(entity);
    if (savedEntity) {
        Common.showScreenSuccessMsg(id ? `${title.slice(0, -1)} updated successfully.` : `${title.slice(0, -1)} added successfully.`);
        let data = await fetchFunction();
        
        // For SubDomains, we need to get domain names
        if (entityType === "SubDomain") {
            const domains = await fetchDomains();
            data = data.map(subDomain => {
                const domain = domains.find(d => d.id === subDomain.domainId);
                return {
                    ...subDomain,
                    domainName: domain ? domain.name : 'Unknown Domain'
                };
            });
        }
        
        initializePagination(data);
        updateTableInfo(data);
        document.getElementById("entityModal").style.display = "none";
    }
}

function toggleDeleteButton() {
    const selectedCount = document.querySelectorAll(".row-select:checked").length;
    const deleteBtn = document.getElementById("btnDeleteSelected");
    deleteBtn.style.display = selectedCount > 0 ? "block" : "none";
}

function updateTableInfo(data) {
    const total = data.length;
    const showing = document.querySelectorAll("#entityTableBody tr").length;
    document.getElementById("tableInfo").textContent = `Showing ${showing > 0 ? 1 : 0} to ${showing} of ${total} entries`;
}

// Router setup
const AdminRouter = Backbone.Router.extend({
    routes: {
        'domains': 'domains',
        'subdomains': 'subdomains',
        'tags': 'tags',
        'sourcetypes': 'sourcetypes',
        'assettypes': 'assettypes',
        'dataformats': 'dataformats',
        'datacollections': 'datacollections'
    },
    domains: function () {
        renderDomainsPage();
    },
    subdomains: function () {
        renderSubDomainsPage();
    },
    tags: function () {
        renderTagsPage();
    },
    sourcetypes: function () {
        renderSourceTypesPage();
    },
    assettypes: function () {
        renderAssetTypesPage();
    },
    dataformats: function () {
        renderDataFormatsPage();
    },
    datacollections: function () {
        renderDataCollectionsPage();
    }
});

// Initialize router
const adminRouter = new AdminRouter();
Backbone.history.start();