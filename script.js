document.addEventListener("DOMContentLoaded", function() {
  const lectures = [
    {title:'Понятие операционной системы',desc:'Что такое ОС и для чего она нужна',video:'https://www.youtube.com/embed/GV1F5kXg6Dg',pdf:'pdf/lecture-1.pdf'},
    {title:'История операционных систем',desc:'Развитие ОС от 1950-х до наших дней',video:'https://www.youtube.com/embed/j9BTHegWUlE',pdf:'pdf/lesson2.pdf'},
    {title:'Основные функции ОС',desc:'Управление процессами и памятью',video:'https://www.youtube.com/embed/hM9cojYRkmQ',pdf:'pdf/lesson3.pdf'},
    {title:'Типы операционных систем',desc:'Обычные, серверные, встроенные и реального времени',video:'https://www.youtube.com/embed/4nv2Z_L3kCw',pdf:'pdf/lesson4.pdf'},
    {title:'MS-DOS',desc:'История классической системы MS-DOS',video:'https://www.youtube.com/embed/aH0D6teYt9w',pdf:'pdf/lesson5.pdf'},
    {title:'Linux',desc:'Обзор ядра и дистрибутивов Linux',video:'https://www.youtube.com/embed/Ulp1Kimblg0',pdf:'pdf/lesson6.pdf'},
    {title:'Unix',desc:'Принципы Unix и его наследие',video:'https://www.youtube.com/embed/5URZCB2oW6c',pdf:'pdf/lesson7.pdf'},
    {title:'Файловые системы',desc:'NTFS, ext4, FAT32, ZFS и т.д.',video:'https://www.youtube.com/embed/6xH4J6s7Gwc',pdf:'pdf/lesson8.pdf'},
    {title:'Современные ОС',desc:'Windows 10/11, macOS, Android, iOS',video:'https://www.youtube.com/embed/1x8fF6IcZg8',pdf:'pdf/lesson9.pdf'}
  ];
  const row = document.getElementById('lecturesRow');
  lectures.forEach(item => {
    const card = document.createElement('article');
    card.className = 'lecture-card';
    card.innerHTML = '<h3>'+item.title+'</h3><p>'+item.desc+'</p><div class="video-wrapper"><iframe src="'+item.video+'" title="'+item.title+'" allowfullscreen></iframe></div><a class="download-btn" href="'+item.pdf+'" download>Скачать PDF</a>';
    row.appendChild(card);
  });
  document.getElementById('navToggle').addEventListener('click', function(){
    document.getElementById('mainNav').classList.toggle('active');
  });
});
