/**
 * Project: Premium Digital Vault Logic
 * Description: Manages the secure persistence and synchronization of 
 * digital bookmarks using browser local storage.
 */

window.addEventListener('DOMContentLoaded', () => {
    // --- Constants & Selectors ---
    const STORAGE_KEY = "digital_vault_v1";
    
    const vaultForm = document.getElementById("bookmark-form");
    const nameInput = document.getElementById("urlName");
    const addressInput = document.getElementById("urlAddress");
    const urlListContainer = document.getElementById('url_list');
    const emptyStateEl = document.getElementById('empty-state');

    // --- State Management ---

    /**
     * fetchVault
     * Retrieves the current collection of links from browser storage.
     */
    const fetchVault = () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    };

    /**
     * commitVault
     * Saves the current collection of links back to browser storage.
     */
    const commitVault = (links) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
    };

    // --- UI Logic ---

    /**
     * toggleVaultState
     * Updates visibility of the empty state message based on the collection size.
     */
    const toggleVaultState = (count) => {
        if (emptyStateEl) {
            emptyStateEl.style.display = count === 0 ? 'block' : 'none';
        }
    };

    /**
     * renderVault
     * Clears and rebuilds the visual library from the current state.
     */
    const renderVault = () => {
        const links = fetchVault();
        urlListContainer.innerHTML = '';

        links.forEach((link, index) => {
            const li = document.createElement("li");
            
            li.innerHTML = `
                <div class="link-info">
                    <a href="${link.address}" target="_blank">
                        ${link.name}
                    </a>
                </div>
                <button class="remove-btn" title="Remove secure link">Remove</button>
            `;

            // Attach Removal Listener
            const removeBtn = li.querySelector('.remove-btn');
            removeBtn.addEventListener('click', () => {
                removeLink(index);
            });

            urlListContainer.appendChild(li);
        });

        toggleVaultState(links.length);
    };

    /**
     * removeLink
     * Removes a specific link from the state and initiates a re-render.
     */
    const removeLink = (index) => {
        const links = fetchVault();
        links.splice(index, 1);
        commitVault(links);
        renderVault();
    };

    /**
     * addSecureLink
     * Validates and processes a new link submission.
     */
    const addSecureLink = (e) => {
        e.preventDefault();
        
        const name = nameInput.value.trim();
        const address = addressInput.value.trim();

        if (!name || !address) return;

        const links = fetchVault();
        links.push({ name, address });

        commitVault(links);
        
        // Clear Inputs & Refresh
        nameInput.value = "";
        addressInput.value = "";
        renderVault();
    };

    // --- Initialization ---
    renderVault();

    // Listeners
    if (vaultForm) {
        vaultForm.addEventListener("submit", addSecureLink);
    }
});
