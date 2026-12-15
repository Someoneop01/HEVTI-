
const photoInput = document.getElementById("photo-upload");
const uploadStatus = document.getElementById("upload-status");

const DB_NAME = "HetviMemoriesDB";
const STORE_NAME = "photos";

function openPhotoDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);

        request.onupgradeneeded = () => {
            const db = request.result;

            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

if (photoInput) {
    photoInput.addEventListener("change", async () => {
        const files = Array.from(photoInput.files || [])
            .filter(file => file.type.startsWith("image/"));

        if (!files.length) {
            uploadStatus.textContent = "Please select image files.";
            return;
        }

        uploadStatus.textContent = "Saving your photos... ❤️";

        try {
            const db = await openPhotoDB();

            await new Promise((resolve, reject) => {
                const transaction = db.transaction(STORE_NAME, "readwrite");
                const store = transaction.objectStore(STORE_NAME);

                files.forEach(file => {
                    store.add({
                        name: file.name,
                        image: file,
                        addedAt: Date.now()
                    });
                });

                transaction.oncomplete = resolve;
                transaction.onerror = () => reject(transaction.error);
                transaction.onabort = () => reject(transaction.error);
            });

            uploadStatus.textContent =
                `${files.length} photo(s) added successfully! ❤️`;

        } catch (error) {
            console.error(error);
            uploadStatus.textContent =
                "Photos could not be saved. Please try again.";
        }

        photoInput.value = "";
    });
}
