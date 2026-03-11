// Show loading indicator
function showLoading() {
  document.getElementById('loading').style.display = 'block';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

// Login form
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    showLoading();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    try {
      const res = await fetch('/api/students/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      document.getElementById('message').textContent = data.message || data.error;
      if (res.ok) {
        window.location.href = '/courses';
      }
    } catch (err) {
      document.getElementById('message').textContent = 'An error occurred. Please try again.';
    } finally {
      hideLoading();
    }
  });
}

// Register form
if (document.getElementById('registerForm')) {
  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    showLoading();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    try {
      const res = await fetch('/api/students/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      document.getElementById('message').textContent = data.message || data.error;
      if (res.ok) {
        window.location.href = '/login';
      }
    } catch (err) {
      document.getElementById('message').textContent = 'An error occurred. Please try again.';
    } finally {
      hideLoading();
    }
  });
}

// Courses page
async function loadCourses() {
  showLoading();
  try {
    const res = await fetch('/api/courses');
    const courses = await res.json();
    const coursesDiv = document.getElementById('courses');
    coursesDiv.innerHTML = courses.map(c => `
      <div class="course-card">
        <h3>${c.title}</h3>
        <p><strong>Description:</strong> ${c.description}</p>
        <p><strong>Instructor:</strong> ${c.instructor}</p>
        <p><strong>Capacity:</strong> ${c.capacity} | <strong>Enrolled:</strong> ${c.enrolled}</p>
        <button class="enroll-btn" onclick="enroll('${c._id}')">Enroll</button>
      </div>
    `).join('');
  } catch (err) {
    console.error('Error loading courses:', err);
  } finally {
    hideLoading();
  }
}

async function loadEnrollments() {
  showLoading();
  try {
    const res = await fetch('/api/enrollments');
    const enrollments = await res.json();
    const enrollmentsDiv = document.getElementById('enrollments');
    if (enrollments.length === 0) {
      enrollmentsDiv.innerHTML = '<p>You are not enrolled in any courses yet.</p>';
    } else {
      enrollmentsDiv.innerHTML = '<table><tr><th>Course</th><th>Instructor</th><th>Date</th></tr>' +
        enrollments.map(e => `<tr><td>${e.course.title}</td><td>${e.course.instructor}</td><td>${new Date(e.date).toLocaleDateString()}</td></tr>`).join('') +
        '</table>';
    }
  } catch (err) {
    console.error('Error loading enrollments:', err);
  } finally {
    hideLoading();
  }
}

async function enroll(courseId) {
  showLoading();
  try {
    const res = await fetch('/api/enrollments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseId })
    });
    const data = await res.json();
    alert(data.message || data.error);
    if (res.ok) {
      loadCourses();
      loadEnrollments();
    }
  } catch (err) {
    alert('An error occurred. Please try again.');
  } finally {
    hideLoading();
  }
}

if (window.location.pathname === '/courses') {
  loadCourses();
  loadEnrollments();
}