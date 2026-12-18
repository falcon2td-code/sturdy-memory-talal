document.addEventListener('DOMContentLoaded', function() {
const timelineData = [
    {
        date: 'March 2017 - Present',
        title: 'Communication Analyst',
        bulletPoints: [
            '-Project Leadership: Led cross-departmental teams in the deployment and optimization of digital signage, IPTV, and unified communications solutions, driving improved information flow and operational efficiency.',
            '-Cloud & Digital Transformation: Spearheaded the rollout of hospital-wide applications demonstrating ability to manage complex technology transitions and champion user adoption.',
            '-Customer Engagement: Acted as a trusted advisor to internal stakeholders, conducting needs assessments, technical consultations, and solution demonstrations to shape technology strategy and maximize value.',
            '-Technical Expertise: Maintained and optimized advanced AV, IPTV and PBX (AVAYA) systems, collaborating with vendors and partners to ensure seamless service delivery and customer satisfaction.',
            '-Strategic Oversight: Provide technical studies, proposals, and vendor negotiations for large-scale audiovisual and IT projects, ensuring alignment with organizational goals and long-term success.'
        ]
    }
];

    const timeline = document.getElementById('timeline');

    timelineData.forEach((item, index) => {
        let entry = document.createElement('div');
        entry.classList.add('timeline-entry');
        entry.setAttribute('id', 'entry-' + index);

        let dot = document.createElement('div');
        dot.classList.add('timeline-dot');

        let date = document.createElement('div');
        date.textContent = item.date;
        date.classList.add('timeline-date');

        let content = document.createElement('div');
        content.classList.add('timeline-content');
        content.setAttribute('id', 'content-' + index);

        let title = document.createElement('h3');
        title.textContent = item.title;

        let description = document.createElement('ul');
        item.bulletPoints.forEach(bullet => {
            let listItem = document.createElement('li');
            listItem.textContent = bullet;
            description.appendChild(listItem);
        });
        description.style.display = 'none'; // Initially hide the description

        // Click event to toggle the description visibility
        entry.addEventListener('click', function() {
            description.style.display = description.style.display === 'none' ? 'block' : 'none';
        });

        content.appendChild(title);
        content.appendChild(description);

        entry.appendChild(dot);
        entry.appendChild(date);
        entry.appendChild(content);

        timeline.appendChild(entry);
    });
});
