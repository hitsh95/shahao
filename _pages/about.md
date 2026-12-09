---
permalink: /
title: "Sha Hao"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

<div class="home-intro">
  <p>I am an Assistant Researcher in the School of Computer Science at Harbin Institute of Technology (Shenzhen). My research focuses on multidimensional dynamic super-resolution imaging and tracking, with an emphasis on integrating optical imaging, computational modeling, and artificial intelligence to enable high spatiotemporal resolution observation and analysis of molecular dynamics.</p>

  <p>My future research aims to address the growing demand for high-throughput and intelligent imaging by developing AI-driven adaptive imaging and multidimensional dynamic tracking techniques. In addition, I seek to advance multispectral imaging and spatiotemporal information fusion methods, providing new tools and methodologies for investigating complex biological mechanisms. I work with <a href="https://faculty.hitsz.edu.cn/zhangyongbing">Prof. Yongbing Zhang</a> and have also collaborated closely with <a href="http://houlab.szbl.ac.cn/">Prof. Shangguo Hou</a> and <a href="https://rieslab.de/">Prof. Jonas Ries</a>. If you are interested in collaboration, please feel free to contact me at <a href="mailto:shahao@hit.edu.cn">shahao@hit.edu.cn</a>.</p>

</div>

<div class="home-links home-contact-list">
  <a href="mailto:shahao@hit.edu.cn"><i class="fas fa-envelope" aria-hidden="true"></i><span>shahao@hit.edu.cn</span></a>
  <a href="https://scholar.google.com.hk/citations?user=-mqUZ8oAAAAJ&hl=zh-CN"><i class="ai ai-google-scholar" aria-hidden="true"></i><span>Google Scholar</span></a>
  <a href="https://orcid.org/my-orcid?orcid=0000-0002-3231-1570"><i class="ai ai-orcid" aria-hidden="true"></i><span>ORCID</span></a>
  <a href="https://github.com/hitsh95"><i class="fab fa-github" aria-hidden="true"></i><span>GitHub</span></a>
</div>

{% if site.data.lab_life.group_photo.image and site.data.lab_life.group_photo.image != "" %}
<section class="home-section home-group-section">
  <h2>Our Group</h2>
  <figure class="home-group-photo">
    <img src="{% if site.data.lab_life.group_photo.image contains '://' %}{{ site.data.lab_life.group_photo.image }}{% else %}{{ site.data.lab_life.group_photo.image | prepend: base_path }}{% endif %}" alt="{{ site.data.lab_life.group_photo.alt | default: 'Group photo' }}">
    {% if site.data.lab_life.group_photo.caption and site.data.lab_life.group_photo.caption != "" %}
      <figcaption>{{ site.data.lab_life.group_photo.caption }}</figcaption>
    {% endif %}
  </figure>
</section>
{% endif %}

<section class="home-section">
  <h2>Work Experience</h2>
  <ul class="home-record-list">
    <li class="home-record-item">
      <span class="home-record-logo-wrap">
        <img class="home-item-logo" src="https://hitsh95.github.io/shahao/images/哈工大logo.png" alt="Harbin Institute of Technology (Shenzhen) logo">
      </span>
      <span class="home-record-content">
        <span class="home-record-title">Harbin Institute of Technology (Shenzhen), Assistant Researcher</span>
        <span class="home-record-subtitle">School of Computer Science and Technology</span>
      </span>
      <span class="home-record-time">Dec 2025 - Present</span>
    </li>
    <li class="home-record-item">
      <span class="home-record-logo-wrap">
        <img class="home-item-logo" src="https://hitsh95.github.io/shahao/images/ZTE.png" alt="ZTE Corporation logo">
      </span>
      <span class="home-record-content">
        <span class="home-record-title">ZTE Corporation, Software Development Engineer</span>
        <span class="home-record-subtitle">Software development and engineering implementation in industrial projects</span>
      </span>
      <span class="home-record-time">Aug 2020 - Aug 2021</span>
    </li>
  </ul>
</section>

<section class="home-section">
  <h2>Education</h2>
  <ul class="home-record-list">
    <li class="home-record-item">
      <span class="home-record-logo-wrap">
        <img class="home-item-logo" src="https://hitsh95.github.io/shahao/images/哈工大logo.png" alt="Harbin Institute of Technology (Shenzhen) logo">
      </span>
      <span class="home-record-content">
        <span class="home-record-title">Harbin Institute of Technology (Shenzhen), Ph.D. in Engineering</span>
        <span class="home-record-subtitle">Research on dynamic multi-dimensional super-resolution imaging and tracking</span>
      </span>
      <span class="home-record-time">Sep 2021 - Dec 2025</span>
    </li>
    <li class="home-record-item">
      <span class="home-record-logo-wrap">
        <img class="home-item-logo" src="https://hitsh95.github.io/shahao/images/wien.png" alt="University of Vienna logo">
      </span>
      <span class="home-record-content">
        <span class="home-record-title">University of Vienna, China Scholarship Council Joint Ph.D. Program</span>
        <span class="home-record-subtitle">Joint doctoral research in advanced microscopy and cellular dynamics</span>
      </span>
      <span class="home-record-time">Sep 2024 - Sep 2025</span>
    </li>
    <li class="home-record-item">
      <span class="home-record-logo-wrap">
        <img class="home-item-logo" src="https://hitsh95.github.io/shahao/images/csu.gif" alt="Central South University logo">
      </span>
      <span class="home-record-content">
        <span class="home-record-title">Central South University, M.S. in Engineering</span>
        <span class="home-record-subtitle">Research focus on intelligent detection and automation</span>
      </span>
      <span class="home-record-time">Sep 2017 - Jun 2020</span>
    </li>
    <li class="home-record-item">
      <span class="home-record-logo-wrap">
        <img class="home-item-logo" src="https://hitsh95.github.io/shahao/images/lit.jpg" alt="Luoyang Institute of Science and Technology logo">
      </span>
      <span class="home-record-content">
        <span class="home-record-title">Luoyang Institute of Science and Technology, B.S. in Engineering</span>
        <span class="home-record-subtitle">Undergraduate training in automation and engineering practice</span>
      </span>
      <span class="home-record-time">Sep 2013 - Jun 2017</span>
    </li>
  </ul>
</section>



<section class="home-section">
  <h2 id="recent-news">Recent News</h2>
  <ul class="home-news-list" aria-labelledby="recent-news" tabindex="0">
    <li>
      <time class="home-news-time" datetime="2026-11">Nov. 2026</time>
      <span class="home-news-body">👏Received funding from the Guangdong Provincial Natural Science Foundation (General Program).</span>
    </li>
    <li>
      <time class="home-news-time" datetime="2026-11">Nov. 2026</time>
      <span class="home-news-body">👏Received funding from the Shenzhen Natural Science Foundation (General Program).</span>
    </li>
    <li>
      <span class="home-news-time">Oct. 2026</span>
      <span class="home-news-body">
        🎊Our paper "Snapshot Spatiotemporal-Spectral Imaging Enabled by Joint Photonic Encoding" was accepted by
        <em style="color: red;">Advanced Science (IF=14.1)</em>. Congratulations to Mr. Chunyu!
        <a href="https://doi.org/10.1002/advs.78383" target="_blank" rel="noopener noreferrer">[Link]</a>
      </span>
    </li>
    <li>
      <span class="home-news-time">Oct. 2026</span>
      <span class="home-news-body">
        👏Congratulations to Mr. Taiqin for awarding the  
         <em style="color: red;"> Ph.D Natioanl scholarship!</em>.
        <a href="https://cs.hitsz.edu.cn/info/1019/8161.htm" target="_blank" rel="noopener noreferrer">[Link]</a>
      </span>
    </li>
    <li>
      <span class="home-news-time">Oct. 2026</span>
      <span class="home-news-body">
        🎊Congratulations to Mr. Xiangyu and Mr. Chunyu! Our paper  was accepted by  
         <em style="color: red;"> ACS Photonics!</em>.
        <a href="https://doi.org/10.1021/acsphotonics.6c01168" target="_blank" rel="noopener noreferrer">[Link]</a>
      </span>
    </li>
    <li>
      <span class="home-news-time">Sept. 2026</span>
       <span class="home-news-body">
        🎊One paper was accepted by the Fortieth Annual Conference on Neural Information Processing Systems! Congratulations to Mr. Taiqin!
        <em style="color: red;"> (NeurIPS-26, CCF-A)</em>.
        <a href="" target="_blank">[Link]</a>
      </span>
    </li>
    <li>
      <span class="home-news-time">Aug 2026</span>
      <span class="home-news-body">
        👏My project has been awarded the National Natural Science Foundation of China (NSFC) Young Scientists Fund (Category C)
      </span>
    </li>
    <li>
      <span class="home-news-time">Jan 2026</span>
      <span class="home-news-body">
        🎊One paper was accepted by the Fortieth AAAI Conference on Artificial Intelligence
        <em style="color: red;"> (AAAI-26, CCF-A)</em>.
        <a href="https://ojs.aaai.org/index.php/AAAI/article/view/37296" target="_blank">[Link]</a>
      </span>
    </li>
    <li>
      <span class="home-news-time">Aug 2025</span>
      <span class="home-news-body">
        🎊Our paper on single-molecule dynamics imaging with 3D target-locking tracking was accepted by 
        <em style="color: red;">Nature Communications</em>.
        <a href="https://www.nature.com/articles/s41467-025-63787-3" target="_blank">[Link]</a>
      </span>
    </li>
    <li>
      <span class="home-news-time">Jul 2025</span>
      <span class="home-news-body">
        👏We received the World Artificial Intelligence Conference (WAIC 2025) Youth Outstanding Paper Nomination Award 
        <em style="color: red;">(Only 10 items)</em>.
        <a href="https://www.waicyop.cn/article/15" target="_blank">[Link]</a>
      </span>
    </li>
  </ul>
</section>

<section class="home-section">
  <h2>Honors &amp; Projects</h2>
  <ul class="home-compact-list">
     <li><span class="home-item-time">2026</span><span class="home-item-body">Guangdong Provincial Natural Science Foundation (General Program) </span></li>
     <li><span class="home-item-time">2026</span><span class="home-item-body">Shenzhen Natural Science Foundation (General Program) </span></li>
     <li><span class="home-item-time">2026</span><span class="home-item-body">Principal Investigator, National Natural Science Foundation of China (NSFC) Young Scientists Fund (Category C) </span></li>
     <li><span class="home-item-time">2025</span><span class="home-item-body">World Artificial Intelligence Conference Youth Outstanding Paper Nomination Award, Shanghai Association for Science and Technology</span></li>
    <li><span class="home-item-time">2024</span><span class="home-item-body">BYD Doctoral Scholarship, Harbin Institute of Technology (Shenzhen)</span></li>
    <li><span class="home-item-time">2023</span><span class="home-item-body">Distinguished Director Scholarship, Shenzhen Bay Laboratory</span></li>
  </ul>
</section>

<div class="home-note">
  Additional publications can be found on the <a href="{{ base_path }}/publications/">full publications page</a>.
</div>
