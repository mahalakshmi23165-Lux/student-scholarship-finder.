// Sample scholarship data for this college project.
// These entries are illustrative examples, not verified current schemes.
const scholarships = [
  {
    name: "National Merit Support (Demo)",
    category: "merit",
    label: "Merit-based",
    description: "An example listing for students with strong academic performance.",
    amount: "Illustrative amount: ₹10,000"
  },
  {
    name: "Student Financial Aid (Demo)",
    category: "need",
    label: "Need-based",
    description: "An example listing showing support based on a student's financial need.",
    amount: "Illustrative amount: ₹15,000"
  },
  {
    name: "Women in Technology Award (Demo)",
    category: "girls",
    label: "For girls",
    description: "An example opportunity created to encourage women pursuing education.",
    amount: "Illustrative amount: ₹20,000"
  },
  {
    name: "Engineering Student Grant (Demo)",
    category: "engineering",
    label: "Engineering",
    description: "An example listing for students studying engineering or technology.",
    amount: "Illustrative amount: ₹12,000"
  },
  {
    name: "Academic Excellence Award (Demo)",
    category: "merit",
    label: "Merit-based",
    description: "An example award for students who maintain good academic results.",
    amount: "Illustrative amount: ₹8,000"
  },
  {
    name: "Girls in STEM Support (Demo)",
    category: "girls",
    label: "For girls",
    description: "An example listing encouraging girls to study science and technology.",
    amount: "Illustrative amount: ₹18,000"
  }
];

const scholarshipGrid = document.getElementById("scholarshipGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

// Display scholarship cards on the page.
function displayScholarships(items) {
  scholarshipGrid.innerHTML = "";

  items.forEach((scholarship) => {
    const card = document.createElement("article");
    card.className = "scholarship-card";

    card.innerHTML = `
      <span class="tag">${scholarship.label}</span>
      <h3>${scholarship.name}</h3>
      <p>${scholarship.description}</p>
      <div class="card-bottom">
        <span class="amount">${scholarship.amount}</span>
        <a class="card-link" href="https://scholarships.gov.in/" target="_blank" rel="noopener noreferrer">Official portal ↗</a>
      </div>
    `;

    scholarshipGrid.appendChild(card);
  });

  resultCount.textContent = `${items.length} result(s)`;
  emptyState.hidden = items.length !== 0;
}

// Search by scholarship name or description, and filter by category.
function filterScholarships() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filteredScholarships = scholarships.filter((scholarship) => {
    const matchesSearch =
      scholarship.name.toLowerCase().includes(searchText) ||
      scholarship.description.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || scholarship.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayScholarships(filteredScholarships);
}

// Update the results whenever the user types or changes the category.
searchInput.addEventListener("input", filterScholarships);
categoryFilter.addEventListener("change", filterScholarships);

// Show all sample scholarships when the page first opens.
displayScholarships(scholarships);
