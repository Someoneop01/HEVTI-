
const DB_NAME = "HetviMemoriesDB";
const STORE_NAME = "photos";

const memoriesGrid = document.getElementById("memories-grid");
const emptyMemories = document.getElementById("empty-memories");
const galleryStatus = document.getElementById("gallery-status");

function openPhotoDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function loadMemories() {
    try {
        const db = await openPhotoDB();

        const photos = await new Promise((resolve, reject) => {
            const transaction = db.transaction(STORE_NAME, "readonly");
            const request = transaction.objectStore(STORE_NAME).getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });

        memoriesGrid.innerHTML = "";

        galleryStatus.textContent =
            photos.length ? `${photos.length} beautiful memories ❤️` : "";

        emptyMemories.hidden = photos.length !== 0;

        photos.forEach(photo => {
            const card = document.createElement("div");
            card.className = "memory-card";

            const image = document.createElement("img");
            image.src = URL.createObjectURL(photo.image);
            image.alt = photo.name || "Our memory";

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-memory";
            deleteButton.type = "button";
            deleteButton.textContent = "×";
            deleteButton.setAttribute("aria-label", "Delete photo");

            deleteButton.addEventListener("click", async () => {
                if (!confirm("Are you sure you want to delete this photo?")) {
                    return;
                }

                try {
                    const transaction = db.transaction(STORE_NAME, "readwrite");
                    transaction.objectStore(STORE_NAME).delete(photo.id);

                    transaction.oncomplete = () => {
                        URL.revokeObjectURL(image.src);
                        loadMemories();
                    };
                } catch (error) {
                    console.error(error);
                    galleryStatus.textContent = "Could not delete photo.";
                }
            });

            card.appendChild(image);
            card.appendChild(deleteButton);
            memoriesGrid.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        galleryStatus.textContent =
            "Unable to load photos. Add a photo from the home page first.";
        emptyMemories.hidden = false;
    }
}

loadMemories();
