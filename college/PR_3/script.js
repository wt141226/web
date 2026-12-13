const facultyData = {
    aids: [
        { name: "Dr. Snehal Patil", role: "Professor & HOD", qual: "Ph.D. in CS", exp: "15 Years" },
        { name: "Prof. Rahul Kulkarni", role: "Associate Professor", qual: "M.Tech. AI & ML", exp: "9 Years" },
        { name: "Prof. Priya Joshi", role: "Assistant Professor", qual: "M.E. Data Science", exp: "6 Years" }
    ],
    comp: [
        { name: "Dr. Sandeep Shinde", role: "Professor & HOD", qual: "Ph.D. in CE", exp: "18 Years" },
        { name: "Prof. Anjali Deshmukh", role: "Associate Professor", qual: "M.E. Networks", exp: "11 Years" },
        { name: "Prof. Amit Verma", role: "Assistant Professor", qual: "M.Tech. Cloud", exp: "5 Years" }
    ],
    it: [
        { name: "Dr. Rajesh Kadam", role: "Professor & HOD", qual: "Ph.D. in IT", exp: "16 Years" },
        { name: "Prof. Pooja Nair", role: "Assistant Professor", qual: "M.Tech. Cybersecurity", exp: "7 Years" },
        { name: "Prof. Vikram Gokhale", role: "Assistant Professor", qual: "M.E. Software Eng.", exp: "4 Years" }
    ]
};

function loadFaculty() {
    const dept = document.getElementById("department-select").value;
    const container = document.getElementById("department-faculty");
    const facultyList = facultyData[dept];

    container.innerHTML = "";

    if (!facultyList) {
        container.innerHTML = "<p>Please select a department above to view faculty members.</p>";
        return;
    }

    facultyList.forEach(prof => {
        container.innerHTML += `
            <details>
                <summary><strong>${prof.name}</strong> - <em>${prof.role}</em></summary>
                <div><strong>Qualification:</strong> ${prof.qual}</div>
                <div><strong>Designation:</strong> ${prof.role}</div>
                <div><strong>Experience:</strong> ${prof.exp}</div>
            </details>
        `;
    });
}