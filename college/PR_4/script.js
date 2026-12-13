async function fetchJSON(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Could not load ' + url + ' (HTTP ' + response.status + ')');
    }
    return await response.json();
}

async function loadAnnouncements() {
    const container = document.getElementById("announcements-container");
    try {
        const notices = await fetchJSON('data/notices.json');
        container.innerHTML = ""; // Clear loading text
        
        notices.forEach(notice => {
            container.innerHTML += `<p>${notice}</p>`;
        });
    } catch (error) {
        container.innerHTML = `<p style="color:red;">Error loading announcements: ${error.message}</p>`;
    }
}

async function loadDepartments() {
    const tbody = document.getElementById("departments-list");
    try {
        const departments = await fetchJSON('data/departments.json');
        tbody.innerHTML = ""; // Clear loading text
        
        departments.forEach(dept => {
            tbody.innerHTML += `
                <tr>
                    <td>${dept.name}</td>
                    <td>${dept.intake}</td>
                </tr>
            `;
        });
    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="2" style="color:red;">Error: ${error.message}</td></tr>`;
    }
}

async function loadFaculty() {
    const deptId = document.getElementById("department-select").value;
    const container = document.getElementById("department-faculty");
    
    if (!deptId) {
        container.innerHTML = "<p>Please select a department above to view faculty members.</p>";
        return;
    }

    container.innerHTML = "<p>Loading faculty data...</p>";

    try {
        const facultyData = await fetchJSON('data/faculty.json');
        const facultyList = facultyData[deptId];
        
        container.innerHTML = "";

        if (!facultyList || facultyList.length === 0) {
            container.innerHTML = "<p>No faculty data found for this department.</p>";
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
    } catch (error) {
        container.innerHTML = `<p style="color:red;">Error loading faculty data: ${error.message}</p>`;
    }
}