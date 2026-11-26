/* =========================================================
   GoGo Matcha – السلوك المشترك لجميع الصفحات
   - بناء الترويسة والتذييل
   - عرض بطاقات المنتجات من سجل المنتجات
   - عرض صفحة تفاصيل المنتج حسب الرابط (?id=...)
   ========================================================= */

(function () {
  'use strict';

  var PRODUCTS = Array.isArray(window.GOGO_PRODUCTS) ? window.GOGO_PRODUCTS : [];

  var ARROW = '<svg class="icon-arrow" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M15 18l-6-6 6-6"/></svg>';

  var CATEGORY_LABELS = {
    'ready-drinks': 'مشروب جاهز',
    'matcha-powder': 'ماتشا بودرة'
  };

  var CATEGORY_PAGES = {
    'ready-drinks': 'ready-drinks.html',
    'matcha-powder': 'matcha-powder.html'
  };

  var NAV_LINKS = [
    { href: 'index.html', label: 'الرئيسية' },
    { href: 'ready-drinks.html', label: 'المشروبات الجاهزة' },
    { href: 'matcha-powder.html', label: 'ماتشا البودرة' }
  ];

  var LOGO = '<img src="assets/gogo-matcha-logo.png" alt="GoGo Matcha – جوجو ماتشا">';

  var WHATSAPP_NUMBER = '966591583902';
  var PHONE_DISPLAY = '+966 59 158 3902';
  var INSTAGRAM = 'gogo_matcha676';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatText(value) {
    if (Array.isArray(value)) {
      return value.map(escapeHtml).join('، ');
    }
    return escapeHtml(value);
  }

  function currentPage() {
    var parts = window.location.pathname.split('/');
    return parts[parts.length - 1] || 'index.html';
  }

  function productUrl(product) {
    return 'product.html?id=' + encodeURIComponent(product.id);
  }

  function whatsappUrl(product) {
    var message = 'مرحباً، أود طلب ' + (product.name || '') +
      (product.price ? ' بسعر ' + product.price : '') + '.';
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  /* ---------- Header ---------- */
  function renderHeader() {
    var mount = document.getElementById('site-header');
    if (!mount) return;

    var page = currentPage();
    var navHtml = NAV_LINKS.map(function (link) {
      var active = link.href === page ? ' is-active' : '';
      return '<a class="site-nav__link' + active + '" href="' + link.href + '">' +
        escapeHtml(link.label) + '</a>';
    }).join('');

    mount.className = 'site-header';
    mount.innerHTML =
      '<div class="container header__inner">' +
        '<a class="brand" href="index.html" aria-label="GoGo Matcha – جوجو ماتشا، الصفحة الرئيسية">' + LOGO + '</a>' +
        '<nav class="site-nav" id="site-nav" aria-label="القائمة الرئيسية">' + navHtml + '</nav>' +
        '<button class="nav-toggle" id="nav-toggle" type="button" aria-label="فتح القائمة" ' +
          'aria-expanded="false" aria-controls="site-nav">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</div>';

    var nav = document.getElementById('site-nav');
    var toggle = document.getElementById('nav-toggle');

    function closeMenu() {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    document.addEventListener('click', function (event) {
      if (!mount.contains(event.target)) closeMenu();
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var mount = document.getElementById('site-footer');
    if (!mount) return;

    var navHtml = NAV_LINKS.map(function (link) {
      return '<a href="' + link.href + '">' + escapeHtml(link.label) + '</a>';
    }).join('');

    mount.className = 'site-footer';
    mount.innerHTML =
      '<div class="container footer__inner">' +
        '<a class="brand" href="index.html" aria-label="GoGo Matcha – جوجو ماتشا، الصفحة الرئيسية">' + LOGO + '</a>' +
        '<nav class="footer__nav" aria-label="روابط الصفحات">' + navHtml + '</nav>' +
        '<div class="footer__contact">' +
          '<span class="footer__contact-title">تواصل معنا</span>' +
          '<a href="tel:+' + WHATSAPP_NUMBER + '"><span class="footer__contact-label">الهاتف:</span> <span dir="ltr">' + PHONE_DISPLAY + '</span></a>' +
          '<a href="https://wa.me/' + WHATSAPP_NUMBER + '" target="_blank" rel="noopener noreferrer"><span class="footer__contact-label">واتساب:</span> <span dir="ltr">' + PHONE_DISPLAY + '</span></a>' +
          '<a href="https://instagram.com/' + INSTAGRAM + '" target="_blank" rel="noopener noreferrer"><span class="footer__contact-label">إنستغرام:</span> <span dir="ltr">@' + INSTAGRAM + '</span></a>' +
          '<div class="footer__location">' +
            '<svg class="icon-pin" viewBox="0 0 24 24" aria-hidden="true">' +
              '<path d="M12 21s7-5.686 7-11a7 7 0 10-14 0c0 5.314 7 11 7 11z"/>' +
              '<circle cx="12" cy="10" r="2.5"/>' +
            '</svg>' +
            '<span><strong>مكة المكرمة</strong><small>التوصيل متاح داخل مكة</small></span>' +
          '</div>' +
        '</div>' +
        '<p class="footer__note">ماتشا في مكة المكرمة</p>' +
      '</div>';
  }

  /* ---------- Product card ---------- */
  function productCard(product) {
    var url = productUrl(product);
    var name = escapeHtml(product.name || '');
    var label = escapeHtml('عرض تفاصيل ' + (product.name || ''));
    var media = product.image
      ? '<img src="' + escapeHtml(product.image) + '" alt="' + name + '" loading="lazy">'
      : '<span class="media-placeholder">' +
          '<span class="media-placeholder__circle" aria-hidden="true"></span>' +
          '<span class="media-placeholder__label">ستضاف الصورة قريباً</span>' +
        '</span>';

    var price = product.price
      ? '<p class="product-card__price">' + escapeHtml(product.price) + '</p>'
      : '';
    var tag = product.tag
      ? '<span class="product-card__tag">' + escapeHtml(product.tag) + '</span>'
      : '';

    return '<article class="product-card">' +
      '<a class="product-card__media" href="' + url + '" aria-label="' + label + '">' + media + tag + '</a>' +
      '<div class="product-card__body">' +
        '<span class="product-card__type">' +
          escapeHtml(CATEGORY_LABELS[product.category] || '') +
        '</span>' +
        '<h3>' + name + '</h3>' +
        price +
        '<a class="product-card__order" href="' + whatsappUrl(product) + '" target="_blank" ' +
          'rel="noopener noreferrer" aria-label="طلب ' + name + ' عبر واتساب">اطلب عبر واتساب</a>' +
      '</div>' +
      '<a class="product-card__arrow" href="' + url + '" aria-label="' + label + '">' + ARROW + '</a>' +
    '</article>';
  }

  /* ---------- Category pages ---------- */
  function renderCategoryGrid() {
    var grid = document.getElementById('product-grid');
    if (!grid) return;

    var category = grid.getAttribute('data-category');
    var items = PRODUCTS.filter(function (product) {
      return product.category === category;
    });

    if (!items.length) return; // keep the "coming soon" state already in the HTML
    grid.innerHTML = items.map(productCard).join('');
  }

  /* ---------- Home page previews ---------- */
  function renderHomePreviews() {
    var grids = document.querySelectorAll('.home-product-grid');
    if (!grids.length) return;

    Array.prototype.forEach.call(grids, function (grid) {
      var category = grid.getAttribute('data-category');
      var limit = parseInt(grid.getAttribute('data-limit'), 10) || 0;
      var featured = grid.getAttribute('data-featured');
      var items;

      if (featured) {
        var ids = featured.split(',').map(function (value) {
          return value.trim();
        }).filter(Boolean);
        items = ids.map(function (id) {
          return PRODUCTS.find(function (product) {
            return String(product.id) === id;
          });
        }).filter(Boolean);
      } else {
        items = PRODUCTS.filter(function (product) {
          return product.category === category;
        });
        if (limit > 0) items = items.slice(0, limit);
      }

      if (!items.length) {
        grid.innerHTML =
          '<div class="coming-soon coming-soon--grid">' +
            '<span class="coming-soon__mark" aria-hidden="true"></span>' +
            '<p>المنتجات ستضاف قريباً.</p>' +
          '</div>';
        return;
      }

      grid.innerHTML = items.map(productCard).join('');
    });
  }

  /* ---------- Product detail page ---------- */
  function detailItem(title, value) {
    if (!value) return '';
    return '<div class="detail-list__item"><dt>' + escapeHtml(title) + '</dt>' +
      '<dd>' + formatText(value) + '</dd></div>';
  }

  function renderDetail() {
    var mount = document.getElementById('product-detail');
    if (!mount) return;

    var backLink = document.getElementById('back-link');
    var breadcrumb = document.getElementById('detail-breadcrumb');
    var id = new URLSearchParams(window.location.search).get('id');
    var product = PRODUCTS.find(function (item) {
      return String(item.id) === String(id);
    });

    if (!product) {
      mount.innerHTML =
        '<div class="coming-soon coming-soon--grid">' +
          '<span class="coming-soon__mark" aria-hidden="true"></span>' +
          '<p>لم تتم إضافة هذا المنتج بعد.</p>' +
        '</div>';
      if (backLink) {
        backLink.href = 'index.html';
        backLink.innerHTML = ARROW + 'العودة إلى الرئيسية';
      }
      if (breadcrumb) {
        breadcrumb.href = 'index.html';
        breadcrumb.textContent = 'الرئيسية';
      }
      return;
    }

    var categoryPage = CATEGORY_PAGES[product.category] || 'index.html';
    var categoryLabel = CATEGORY_LABELS[product.category] || 'المنتجات';

    if (backLink) backLink.href = categoryPage;
    if (breadcrumb) {
      breadcrumb.href = categoryPage;
      breadcrumb.textContent = categoryLabel;
    }
    if (product.name) {
      document.title = product.name + ' | GoGo Matcha – جوجو ماتشا';
    }

    var gallery = Array.isArray(product.gallery) && product.gallery.length
      ? product.gallery
      : (product.image ? [product.image] : []);
    var media = gallery.length
      ? '<span class="detail-media__grid">' + gallery.map(function (src) {
          return '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(product.name || '') + '">';
        }).join('') + '</span>'
      : '<span class="media-placeholder">' +
          '<span class="media-placeholder__circle" aria-hidden="true"></span>' +
          '<span class="media-placeholder__label">ستضاف الصورة قريباً</span>' +
        '</span>';

    var description = product.description
      ? '<p class="detail-description">' + formatText(product.description) + '</p>'
      : '';

    var contentsLabel = product.category === 'ready-drinks' ? 'حجم الكوب' : 'الكمية';
    var list = detailItem('المكونات', product.ingredients) +
      detailItem(contentsLabel, product.contents) +
      detailItem('محتويات البوكس', product.boxContents) +
      detailItem('تفاصيل إضافية', product.extraDetails);

    var orderButton = '<a class="btn btn--order" href="' + whatsappUrl(product) + '" ' +
      'target="_blank" rel="noopener noreferrer">اطلب عبر واتساب' + ARROW + '</a>';

    mount.innerHTML =
      '<a class="detail-media' + (gallery.length > 1 ? ' detail-media--gallery' : '') +
        '" href="#product-details" aria-label="عرض تفاصيل ' +
        escapeHtml(product.name || 'المنتج') + '">' +
        media +
        '<span class="detail-media__arrow" aria-hidden="true">' + ARROW + '</span>' +
      '</a>' +
      '<div class="detail-info" id="product-details">' +
        (product.tag ? '<span class="detail-tag">' + escapeHtml(product.tag) + '</span>' : '') +
        '<span class="eyebrow">' + escapeHtml(categoryLabel) + '</span>' +
        '<h1>' + escapeHtml(product.name || '') + '</h1>' +
        (product.price ? '<p class="detail-price">' + escapeHtml(product.price) + '</p>' : '') +
        description +
        (list ? '<dl class="detail-list">' + list + '</dl>' : '') +
        orderButton +
      '</div>';
  }

  function init() {
    renderHeader();
    renderFooter();
    renderCategoryGrid();
    renderHomePreviews();
    renderDetail();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
