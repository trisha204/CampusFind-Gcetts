// Initial CampusFind GCETTS Data
let campusItems = [
  {
    id: 1,
    status: "FOUND",
    category: "Accessories",
    title: "Purse",
    description: "A pink purse was found near the benches after 2nd period.",
    location: "Near GCETTS Canteen",
    date: "25/11/2026",
    contact: "Sohini Das (TT 2nd Yr • Reg: 23110010018)",
    postedByReg: "23110010018",
    image: "",
    icon: "👜"
  },
  {
    id: 2,
    status: "FOUND",
    category: "Bags",
    title: "Bag",
    description: "A grey laptop bag left behind on the ground floor corridor.",
    location: "Main Academic Block",
    date: "25/11/2026",
    contact: "Arnab Roy (CSE 3rd Yr • Reg: 22110010042)",
    postedByReg: "22110010042",
    image: "",
    icon: "🎒"
  },
  {
    id: 3,
    status: "LOST",
    category: "Accessories",
    title: "Key Chain",
    description: "A small Harry Potter key chain with two hostel room keys attached.",
    location: "Near GCETTS Canteen",
    date: "24/11/2026",
    contact: "Priya Sen (IT 2nd Yr • Reg: 23110010011)",
    postedByReg: "23110010011",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=600&q=80",
    icon: "🔑"
  },
  {
    id: 4,
    status: "FOUND",
    category: "Electronics",
    title: "Casio Scientific Calculator",
    description: "fx-991EX Classwiz found on desk #14 after Engineering Math exam.",
    location: "Textile Dept. Building",
    date: "23/11/2026",
    contact: "Subham Pal (APM 3rd Yr • Reg: 22110010009)",
    postedByReg: "22110010009",
    image: "",
    icon: "🧮"
  },
  {
    id: 5,
    status: "LOST",
    category: "ID & Cards",
    title: "GCETTS Library Card & ID",
    description: "Lost blue lanyard containing college ID card and Central Library pass.",
    location: "Central Library",
    date: "22/11/2026",
    contact: "Debanjan Ghosh (CSE 1st Yr • Reg: 24110010027)",
    postedByReg: "24110010027",
    image: "",
    icon: "🪪"
  },
  {
    id: 6,
    status: "FOUND",
    category: "Books & Notes",
    title: "Textile Testing Lab Manual",
    description: "Spiral-bound lab notebook with name initials 'R.K.' on the cover.",
    location: "College Main Gate",
    date: "21/11/2026",
    contact: "Security Desk (Main Gate)",
    postedByReg: "ADMIN",
    image: "",
    icon: "📘"
  }
];

// Active Verified Student Session
let loggedInStudent = JSON.parse(sessionStorage.getItem("gcetts_verified_student")) || null;

// DOM Elements
const loginScreen = document.getElementById("loginScreen");
const studentLoginForm = document.getElementById("studentLoginForm");

const itemsGrid = document.getElementById("itemsGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const statusFilter = document.getElementById("statusFilter");
const categoryFilter = document.getElementById("categoryFilter");
const resultsCount = document.getElementById("resultsCount");

const postModal = document.getElementById("postModal");
const openPostModalBtn = document.getElementById("openPostModalBtn");
const postItemForm = document.getElementById("postItemForm");
const detailsModal = document.getElementById("detailsModal");

// Sync Navbar & Login Screen
function checkLoginState() {
  const avatarEl = document.querySelector(".user-avatar");
  const nameEl = document.querySelector(".user-name");

  if (!loggedInStudent) {
    if (loginScreen) loginScreen.classList.remove("hidden");
    return;
  }

  if (loginScreen) loginScreen.classList.add("hidden");
  if (avatarEl) avatarEl.textContent = loggedInStudent.name.charAt(0).toUpperCase();
  if (nameEl) nameEl.textContent = `${loggedInStudent.name.split(" ")[0]} (${loggedInStudent.reg})`;
}

// Handle Login Form Submission
if (studentLoginForm) {
  studentLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("stuName").value.trim();
    const reg = document.getElementById("stuReg").value.trim();
    const email = document.getElementById("stuEmail").value.trim();
    const dept = document.getElementById("stuDept").value;
    const phone = document.getElementById("stuPhone").value.trim();

    if (!name || !reg || !email || !dept || !phone) {
      alert("Please fill in all student verification fields.");
      return;
    }

    loggedInStudent = { name, reg, email, dept, phone };
    sessionStorage.setItem("gcetts_verified_student", JSON.stringify(loggedInStudent));
    checkLoginState();
  });
}

// Logout Button Returns to Split Login Page
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("gcetts_verified_student");
    loggedInStudent = null;
    if (studentLoginForm) studentLoginForm.reset();
    if (loginScreen) loginScreen.classList.remove("hidden");
  });
}

// Render Item Cards
function renderItems(list) {
  resultsCount.textContent = `Showing ${list.length} campus ${list.length === 1 ? "item" : "items"}`;

  if (list.length === 0) {
    itemsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No matching items found on GCETTS campus</h3>
        <p>Try clearing your filters or click <strong>+ Post Item</strong> to report one.</p>
      </div>
    `;
    return;
  }

  itemsGrid.innerHTML = list
    .map((item) => {
      const isFound = item.status === "FOUND";
      const badgeClass = isFound ? "status-found" : "status-lost";
      const badgeSymbol = isFound ? "✓" : "!";

      const mediaHTML = item.image
        ? `<img src="${item.image}" alt="${item.title}" loading="lazy" />`
        : `<span class="placeholder-icon" aria-hidden="true">${item.icon || "🎒"}</span>`;

      return `
        <article class="item-card">
          <div class="card-media">
            ${mediaHTML}
          </div>
          <div class="card-body">
            <div class="card-badges">
              <span class="status-badge ${badgeClass}">${badgeSymbol} ${item.status}</span>
              <span class="category-tag">${item.category}</span>
            </div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-desc">${item.description}</p>
            <div class="card-meta">
              <div class="meta-row">📍 <span>${item.location}</span></div>
              <div class="meta-row">📅 <span>${item.date}</span></div>
            </div>
            <button class="view-btn" onclick="openDetails(${item.id})">View Details →</button>
          </div>
        </article>
      `;
    })
    .join("");
}

// Smart Keyword & Dropdown Filter
function filterItems() {
  const rawQuery = searchInput.value.toLowerCase().trim();
  const statusVal = statusFilter.value;
  const categoryVal = categoryFilter.value;

  const stopWords = ["i", "lost", "found", "my", "a", "an", "the", "near", "at", "in", "yesterday", "today"];
  const keywords = rawQuery
    .split(/\s+/)
    .filter((word) => word && !stopWords.includes(word));

  const filtered = campusItems.filter((item) => {
    const matchesStatus = statusVal === "ALL" || item.status === statusVal;
    const matchesCategory = categoryVal === "ALL" || item.category === categoryVal;

    const searchableText = `${item.title} ${item.description} ${item.location} ${item.category}`.toLowerCase();
    const matchesQuery =
      keywords.length === 0 || keywords.some((word) => searchableText.includes(word));

    return matchesStatus && matchesCategory && matchesQuery;
  });

  renderItems(filtered);
}

// Open Item Details Modal
window.openDetails = function (id) {
  const item = campusItems.find((entry) => entry.id === id);
  if (!item) return;

  const isPoster = loggedInStudent && item.postedByReg === loggedInStudent.reg;

  const ownerControls = isPoster
    ? `
      <button class="btn btn-ghost" style="border:1px solid #d1d5db;" onclick="openEditForm(${item.id})">
        ✎ Edit Details
      </button>
      <button class="btn btn-danger" onclick="deleteByPoster(${item.id})">
        ✓ Returned &amp; Delete
      </button>
    `
    : `
      <button class="btn btn-ghost" style="color:#b91c1c; font-size:0.82rem;" onclick="reportItem(${item.id})">
        🚩 Report Fake / Abuse
      </button>
    `;

  document.getElementById("detailTitle").textContent = `${item.title} (${item.status})`;
  document.getElementById("detailBody").innerHTML = `
    <p><strong>Category:</strong> ${item.category}</p>
    <p><strong>Description:</strong> ${item.description}</p>
    <p><strong>GCETTS Location:</strong> ${item.location}</p>
    <p><strong>Date Reported:</strong> ${item.date}</p>
    <p><strong>Verified Poster:</strong> ${item.contact}</p>
    <div class="claim-box">
      <p style="margin-bottom:8px; font-weight:700; color:#4f39f6;">
        ${item.status === "FOUND" ? "Is this yours?" : "Did you find this item?"}
      </p>
      <p style="font-size:0.84rem; color:#4b5563; margin-bottom:10px;">
        Verify your GCETTS Student ID at the Student Union Room or message the reporter directly.
      </p>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button class="btn btn-primary" onclick="alert('Notification sent to ${item.contact} from ${loggedInStudent ? loggedInStudent.name + " (Ph: " + loggedInStudent.phone + ")" : ""}! Please meet at GCETTS Student Common Room.')">
          Connect with ${item.contact.split("(")[0].trim()}
        </button>
        ${ownerControls}
      </div>
    </div>
  `;

  detailsModal.classList.remove("hidden");
};

// Delete Item Once Returned (Only Visible to Matching Registration Number)
window.deleteByPoster = function (id) {
  const item = campusItems.find((entry) => entry.id === id);
  if (!item) return;

  if (!confirm(`Confirm that "${item.title}" has been returned to its owner and remove this post?`)) {
    return;
  }

  campusItems = campusItems.filter((entry) => entry.id !== id);
  detailsModal.classList.add("hidden");
  filterItems();
};

// Report Fake or Harassing Post
window.reportItem = function (id) {
  const item = campusItems.find((entry) => entry.id === id);
  if (!item) return;

  const reason = prompt(`Report "${item.title}" to GCETTS Student Council:\nEnter reason (e.g., Fake item, Harassment):`);
  if (!reason || !reason.trim()) return;

  alert(`Flagged by Reg. ${loggedInStudent ? loggedInStudent.reg : "Student"}. This post has been hidden and sent to GCETTS Admin for review.`);
  campusItems = campusItems.filter((entry) => entry.id !== id);
  detailsModal.classList.add("hidden");
  filterItems();
};

// Edit Details Form inside Modal
window.openEditForm = function (id) {
  const item = campusItems.find((entry) => entry.id === id);
  if (!item) return;

  document.getElementById("detailTitle").textContent = `Edit Details: ${item.title}`;
  document.getElementById("detailBody").innerHTML = `
    <form id="editItemForm" class="modal-form">
      <div class="form-row">
        <div class="form-group">
          <label for="editStatus">Type</label>
          <select id="editStatus" required>
            <option value="FOUND" ${item.status === "FOUND" ? "selected" : ""}>Found Item</option>
            <option value="LOST" ${item.status === "LOST" ? "selected" : ""}>Lost Item</option>
          </select>
        </div>
        <div class="form-group">
          <label for="editCategory">Category</label>
          <select id="editCategory" required>
            <option value="Accessories" ${item.category === "Accessories" ? "selected" : ""}>Accessories</option>
            <option value="Electronics" ${item.category === "Electronics" ? "selected" : ""}>Electronics</option>
            <option value="ID & Cards" ${item.category === "ID & Cards" ? "selected" : ""}>ID & Cards</option>
            <option value="Books & Notes" ${item.category === "Books & Notes" ? "selected" : ""}>Books & Notes</option>
            <option value="Bags" ${item.category === "Bags" ? "selected" : ""}>Bags</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="editTitle">Item Name</label>
        <input type="text" id="editTitle" value="${item.title}" required />
      </div>

      <div class="form-group">
        <label for="editDesc">Description</label>
        <textarea id="editDesc" rows="2" required>${item.description}</textarea>
      </div>

      <div class="form-group">
        <label for="editLocation">GCETTS Location</label>
        <select id="editLocation" required>
          <option value="Near GCETTS Canteen" ${item.location === "Near GCETTS Canteen" ? "selected" : ""}>Near GCETTS Canteen</option>
          <option value="Textile Dept. Building" ${item.location === "Textile Dept. Building" ? "selected" : ""}>Textile Dept. Building</option>
          <option value="Main Academic Block" ${item.location === "Main Academic Block" ? "selected" : ""}>Main Academic Block</option>
          <option value="Central Library" ${item.location === "Central Library" ? "selected" : ""}>Central Library</option>
          <option value="CSE / IT Lab" ${item.location === "CSE / IT Lab" ? "selected" : ""}>CSE / IT Lab</option>
          <option value="College Main Gate" ${item.location === "College Main Gate" ? "selected" : ""}>College Main Gate</option>
        </select>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-ghost" onclick="openDetails(${item.id})">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </div>
    </form>
  `;

  document.getElementById("editItemForm").addEventListener("submit", (e) => {
    e.preventDefault();
    item.status = document.getElementById("editStatus").value;
    item.category = document.getElementById("editCategory").value;
    item.title = document.getElementById("editTitle").value.trim();
    item.description = document.getElementById("editDesc").value.trim();
    item.location = document.getElementById("editLocation").value;

    filterItems();
    openDetails(item.id);
  });
};

// Event Listeners
searchInput.addEventListener("input", filterItems);
searchBtn.addEventListener("click", filterItems);
statusFilter.addEventListener("change", filterItems);
categoryFilter.addEventListener("change", filterItems);

openPostModalBtn.addEventListener("click", () => {
  if (!loggedInStudent) {
    if (loginScreen) loginScreen.classList.remove("hidden");
    return;
  }
  const contactInput = document.getElementById("itemContact");
  if (contactInput) {
    contactInput.value = `${loggedInStudent.name} (${loggedInStudent.dept} • Reg: ${loggedInStudent.reg})`;
    contactInput.readOnly = true;
  }
  postModal.classList.remove("hidden");
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-close");
    document.getElementById(targetId).classList.add("hidden");
  });
});

window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    e.target.classList.add("hidden");
  }
});

// Handle New Post Submission
postItemForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const today = new Date();
  const formattedDate = `${String(today.getDate()).padStart(2, "0")}/${String(
    today.getMonth() + 1
  ).padStart(2, "0")}/${today.getFullYear()}`;

  const categoryIcons = {
    Accessories: "👜",
    Electronics: "📱",
    "ID & Cards": "🪪",
    "Books & Notes": "📘",
    Bags: "🎒"
  };

  const selectedCategory = document.getElementById("itemCategory").value;

  const newItem = {
    id: Date.now(),
    status: document.getElementById("itemStatus").value,
    category: selectedCategory,
    title: document.getElementById("itemTitle").value.trim(),
    description: document.getElementById("itemDesc").value.trim(),
    location: document.getElementById("itemLocation").value,
    date: formattedDate,
    contact: `${loggedInStudent.name} (${loggedInStudent.dept} • Reg: ${loggedInStudent.reg})`,
    postedByReg: loggedInStudent.reg,
    image: document.getElementById("itemImage").value.trim(),
    icon: categoryIcons[selectedCategory] || "📦"
  };

  campusItems.unshift(newItem);
  postItemForm.reset();
  postModal.classList.add("hidden");
  filterItems();
});

// Initial Startup
checkLoginState();
renderItems(campusItems);