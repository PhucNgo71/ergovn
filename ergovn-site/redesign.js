/* Presentation-only refresh. Existing project, maker and inquiry handlers remain in place. */
(() => {
  const copy = {
    en: {
      utility: "Furniture for spaces that matter.",
      heroEyebrow: "INTERNATIONAL DESIGN. LOCAL UNDERSTANDING.",
      heroTitle: "Better spaces.\nBetter work.",
      heroBody: "Thoughtfully selected furniture. Beautifully considered spaces. From the first conversation to the final installation.",
      primary: "Explore our projects",
      secondary: "Start a conversation",
      heroFoot: "Office / Education / Hospitality",
      projectLabel: "A space brought to life",
      introEyebrow: "THE ERGOVN APPROACH",
      introTitle: "Global perspectives.\nPersonal attention.",
      introBody: "We connect the right people, products and ideas to create spaces that feel right — and work beautifully. Your project, considered from every angle.",
      makersTitle: "Good design.\nGreat company.",
      makersBody: "A carefully selected network of international makers. One point of contact, from specification to delivery.",
      productsTitle: "Considered down to the detail.",
      aboutTitle: "More than furniture.\nA project partner.",
      projectsTitle: "Completed projects.",
      completionEyebrow: "COMPLETED PROJECTS",
      completionTitle: "From vision\nto everyday life.",
      referenceEyebrow: "IDEAS FROM OUR MAKERS",
      referenceTitle: "A little inspiration.",
      referenceNote: "Manufacturer reference images. These are not projects delivered by Ergovn.",
      contactEyebrow: "LET’S MAKE SPACE FOR SOMETHING GOOD",
      contactTitle: "Your next space\nstarts here.",
      contactBody: "A new workplace, a fresh perspective, or a project taking shape. Tell us what you have in mind.",
      contactDirect: "Prefer a conversation?",
      zoom: "View full image",
      menu: "Menu", close: "Close", projectSuffix: "Completed project",
    },
    vi: {
      utility: "Tư vấn · Cung cấp · Lắp đặt",
      heroEyebrow: "ERGOVN / VIỆT NAM & APAC",
      heroTitle: "Giải pháp nội thất\ncho dự án.",
      heroBody: "Ergovn tư vấn, cung cấp và lắp đặt nội thất cho văn phòng, cơ sở giáo dục và khách sạn tại Việt Nam và khu vực APAC.",
      primary: "Xem dự án",
      secondary: "Liên hệ tư vấn",
      heroFoot: "Văn phòng / Giáo dục / Khách sạn",
      projectLabel: "Dự án đã thực hiện",
      introEyebrow: "GIẢI PHÁP CỦA ERGOVN",
      introTitle: "Tư vấn, cung cấp\nvà lắp đặt nội thất.",
      introBody: "Dựa trên nhu cầu sử dụng, ngân sách và tiến độ, Ergovn đề xuất sản phẩm và phương án cung cấp. Chúng tôi phối hợp với khách hàng và đơn vị thiết kế trong quá trình triển khai.",
      makersTitle: "Thương hiệu\nvà nhà sản xuất.",
      makersBody: "Tham khảo sản phẩm từ các thương hiệu quốc tế. Ergovn tư vấn lựa chọn theo yêu cầu của từng dự án.",
      productsTitle: "Sản phẩm tiêu biểu.",
      aboutTitle: "Đối tác cung cấp\nnội thất dự án.",
      projectsTitle: "Dự án đã thực hiện.",
      completionEyebrow: "DỰ ÁN ĐÃ HOÀN THIỆN",
      completionTitle: "Dự án\nđã bàn giao.",
      referenceEyebrow: "HÌNH ẢNH THAM KHẢO TỪ NHÀ SẢN XUẤT",
      referenceTitle: "Ứng dụng sản phẩm.",
      referenceNote: "Hình ảnh tham khảo từ nhà sản xuất, không phải dự án do Ergovn thực hiện.",
      contactEyebrow: "LIÊN HỆ ERGOVN",
      contactTitle: "Trao đổi về\ndự án của bạn.",
      contactBody: "Để lại thông tin liên hệ và loại dự án. Ergovn sẽ liên hệ để trao đổi nhu cầu.",
      contactDirect: "Liên hệ trực tiếp",
      zoom: "Xem ảnh đầy đủ",
      menu: "Menu", close: "Đóng", projectSuffix: "Dự án đã hoàn thiện",
    },
  };
  const heroProjects = [
    { src: "/project-photos/Netcompany/web/01-hero.jpg", name: "Netcompany Vietnam", city: "Ho Chi Minh City" },
    { src: "/project-photos/one-tech-stop-hcm/web/01-hero.jpg", name: "One Tech Stop (HCM)", city: "Ho Chi Minh City" },
    { src: "/project-photos/sky-mavis/web/01-hero.jpg", name: "Sky Mavis", city: "Ho Chi Minh City" },
  ];
  const productCopyVi = [
    ["Ghế làm việc", "Ghế công thái học cho khu làm việc cá nhân và phòng lãnh đạo."],
    ["Ghế đa dụng", "Ghế gỗ cho phòng đào tạo, quán cà phê, thư viện và các khu vực sử dụng linh hoạt."],
    ["Buồng cách âm", "Buồng cách âm một người, có ghế ngồi, dành cho gọi điện, họp trực tuyến và làm việc tập trung."],
    ["Nội thất cộng tác", "Khu ngồi mở cho trao đổi nhanh và làm việc linh hoạt."],
    ["Bàn làm việc có vách ngăn", "Giải pháp làm việc có vách ngăn, phù hợp khi cần tập trung và riêng tư."],
    ["Bàn họp", "Bàn cho phòng họp, phòng họp lãnh đạo và các buổi làm việc nhóm."],
  ];
  const metadataVi = {
    "Scope": "Phạm vi cung cấp", "Partner": "Đối tác", "Location": "Địa điểm", "General contractor": "Tổng thầu",
    "System Furniture / Meeting Room / Glass Partition Solution": "Hệ nội thất / Phòng họp / Giải pháp vách kính",
    "Workplace Furniture / Meeting Room / Collaboration": "Nội thất văn phòng / Phòng họp / Khu cộng tác",
    "Loose Furniture / Framery Phonebooth": "Nội thất rời / Buồng cách âm Framery",
    "System Furniture / Meeting Room / Glass Partition": "Hệ nội thất / Phòng họp / Vách kính",
    "System Furniture / Phonebooth / Open Office": "Hệ nội thất / Buồng cách âm / Văn phòng mở",
    "Ergovn project delivery": "Ergovn",
    "Ho Chi Minh City": "TP. Hồ Chí Minh", "Da Nang": "Đà Nẵng", "Vietnam": "Việt Nam",
  };
  const makerDescriptionsVi = {
    "Zenith": "Nội thất dự án, giải pháp bố trí văn phòng và không gian thương mại tại khu vực châu Á – Thái Bình Dương.",
    "Humanscale": "Ghế công thái học, tay đỡ màn hình, đèn và phụ kiện hỗ trợ làm việc.",
    "Wilkhahn": "Ghế, bàn họp và nội thất cho văn phòng, phòng họp và cơ sở giáo dục từ Đức.",
    "Andreu World": "Bàn ghế cho văn phòng, cơ sở giáo dục, khách sạn và không gian công cộng.",
    "Framery": "Buồng cách âm dành cho gọi điện, họp và làm việc tập trung.",
    "HOLMRIS B8": "Nội thất Đan Mạch cho văn phòng, cơ sở giáo dục, khách sạn và không gian công cộng.",
    "HAY": "Bàn ghế, đèn và phụ kiện nội thất Đan Mạch cho nhiều loại không gian.",
    "Milliken": "Thảm tấm và vật liệu sàn cho văn phòng, cơ sở giáo dục, khách sạn và khu vực có mật độ sử dụng cao.",
    "Teknion": "Hệ vách, nội thất văn phòng và giải pháp bố trí không gian cho các dự án quy mô lớn.",
    "Markant": "Bàn làm việc, tủ lưu trữ và hệ nội thất công thái học cho văn phòng.",
    "Lamex": "Hệ nội thất và giải pháp không gian làm việc cho doanh nghiệp và tổ chức.",
    "Arper": "Bàn ghế và nội thất Ý cho văn phòng, khách sạn và không gian công cộng.",
    "Actiforce": "Hệ bàn điều chỉnh độ cao và linh kiện công thái học cho không gian làm việc.",
    "Wintech": "Linh kiện công thái học, tay đỡ màn hình và phụ kiện cho bàn làm việc.",
    "Proffice": "Nội thất dự án và hệ nội thất văn phòng.",
    "Artifort": "Ghế thư giãn và nội thất cho khách sạn, dự án thương mại và không gian công cộng.",
    "Network++": "Các thương hiệu và nguồn cung bổ sung được xem xét theo nhu cầu dự án.",
  };
  const countriesVi = {
    "Australia / Asia-Pacific": "Úc / Châu Á – Thái Bình Dương", "United States": "Hoa Kỳ",
    "Germany": "Đức", "Spain": "Tây Ban Nha", "Finland": "Phần Lan", "Denmark": "Đan Mạch",
    "Canada": "Canada", "Netherlands": "Hà Lan", "Hong Kong": "Hồng Kông", "Italy": "Ý",
    "Taiwan": "Đài Loan", "Asia-Pacific": "Châu Á – Thái Bình Dương", "International": "Quốc tế",
  };
  const photoNamesVi = {
    "Open office": "Khu văn phòng mở", "Arrival": "Khu lễ tân", "Phonebooths": "Buồng cách âm",
    "Meeting room": "Phòng họp", "Focus room": "Phòng làm việc riêng", "Workplace": "Văn phòng",
    "Collaboration": "Khu cộng tác", "Focus work": "Khu làm việc tập trung", "Boardroom": "Phòng họp lãnh đạo",
    "Floor finish": "Chi tiết sàn", "Framery phonebooths": "Buồng cách âm Framery", "Training room": "Phòng đào tạo",
    "Lounge": "Khu ngồi nghỉ", "Framery phonebooth": "Buồng cách âm Framery", "Cafe seating": "Khu bàn ghế",
    "Workstations": "Khu bàn làm việc", "Glass partition": "Vách kính", "Phonebooth": "Buồng cách âm", "Planters": "Bồn cây",
  };
  const text = (element, value) => {
    if (element && element.textContent !== value) element.textContent = value;
  };
  const sync = (selector, value) => text(document.querySelector(selector), value);
  let navigation;
  let menuButton;
  const projectGalleries = new WeakMap();

  function closeMenu(restoreFocus = false) {
    if (!navigation) return;
    navigation.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (restoreFocus) menuButton?.focus();
  }

  function prepareNavigation(c) {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    navigation = nav;
    if (!nav.querySelector(".redesign-brand")) {
      const brand = document.createElement("a");
      brand.href = "#top";
      brand.className = "redesign-brand";
      brand.setAttribute("aria-label", "Ergovn — Always be better");
      brand.innerHTML = 'Ergovn<span>Always be better.</span>';
      nav.prepend(brand);
      const links = nav.querySelector("nav");
      links.id = "primary-navigation";
      menuButton = document.createElement("button");
      menuButton.className = "redesign-menu";
      menuButton.type = "button";
      menuButton.setAttribute("aria-controls", links.id);
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.innerHTML = '<span>Menu</span><i aria-hidden="true"></i>';
      nav.append(menuButton);
      menuButton.addEventListener("click", () => {
        const open = nav.classList.toggle("menu-open");
        menuButton.setAttribute("aria-expanded", String(open));
      });
      links.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
      });
      nav.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("menu-open")) {
          closeMenu(true);
        }
      });
      document.addEventListener("click", (event) => {
        if (!nav.contains(event.target)) closeMenu();
      });
    }
    sync(".redesign-menu span", c.menu);
    sync(".topbar > div:first-child > span:first-child", "VIETNAM / APAC");
    sync(".topbar-line", c.utility);
  }

  function prepareHero(c) {
    const hero = document.querySelector(".hero");
    const caption = hero?.querySelector(".hero-caption");
    if (!caption) return;
    if (!caption.querySelector(".redesign-hero-body")) {
      const eyebrow = document.createElement("p");
      eyebrow.className = "eyebrow redesign-hero-eyebrow";
      const heading = document.createElement("h1");
      heading.className = "redesign-hero-title";
      caption.prepend(eyebrow, heading);
      const body = document.createElement("p");
      body.className = "redesign-hero-body";
      const actions = document.createElement("div");
      actions.className = "redesign-hero-actions";
      actions.innerHTML = '<a href="#projects" class="redesign-primary"></a><a href="#contact" class="redesign-secondary"></a>';
      const foot = document.createElement("p");
      foot.className = "redesign-hero-foot";
      caption.append(body, actions, foot);
      const label = document.createElement("div");
      label.className = "redesign-hero-project";
      label.innerHTML = '<span></span><strong></strong><small></small>';
      hero.append(label);
      const pausedPhoto = document.createElement("img");
      pausedPhoto.className = "redesign-paused-photo";
      pausedPhoto.hidden = true;
      pausedPhoto.alt = "";
      hero.prepend(pausedPhoto);
      const pause = document.createElement("button");
      pause.className = "redesign-hero-pause";
      pause.type = "button";
      pause.setAttribute("aria-pressed", "false");
      pause.textContent = "Ⅱ";
      pause.setAttribute("aria-label", "Pause hero slideshow");
      // A static local image covers the original animated carousel while paused.
      pause.addEventListener("click", () => {
        const paused = pause.getAttribute("aria-pressed") !== "true";
        pause.setAttribute("aria-pressed", String(paused));
        hero.dataset.paused = String(paused);
        if (paused) hero.dataset.pausedIndex = String(activeHeroIndex(hero));
        pause.textContent = paused ? "▷" : "Ⅱ";
        enhance();
      });
      hero.querySelector(".hero-dots")?.append(pause);
      hero.addEventListener("click", (event) => {
        if (event.target.closest('.hero-dots button:not(.redesign-hero-pause)')) {
          hero.dataset.paused = "false";
          pause.setAttribute("aria-pressed", "false");
          pause.textContent = "Ⅱ";
        }
      });
    }
    text(caption.querySelector(".redesign-hero-eyebrow"), c.heroEyebrow);
    text(caption.querySelector(".redesign-hero-title"), c.heroTitle);
    text(caption.querySelector(".redesign-hero-body"), c.heroBody);
    text(caption.querySelector(".redesign-primary"), `${c.primary} ↗`);
    text(caption.querySelector(".redesign-secondary"), `${c.secondary} →`);
    text(caption.querySelector(".redesign-hero-foot"), c.heroFoot);
    const index = hero.dataset.paused === "true" ? Number(hero.dataset.pausedIndex) : activeHeroIndex(hero);
    const project = heroProjects[index] || heroProjects[0];
    const runningProject = heroProjects[activeHeroIndex(hero)] || heroProjects[0];
    hero.querySelectorAll(".hero-slide img").forEach((image) => {
      // Only replace a newly created slide, not the outgoing local photo.
      if (!image.getAttribute("src")?.startsWith("/project-photos/")) {
        image.setAttribute("src", runningProject.src);
        image.dataset.projectName = runningProject.name;
      }
      const alt = `${image.dataset.projectName || runningProject.name} — ${c.projectSuffix}`;
      if (image.alt !== alt) image.alt = alt;
    });
    text(hero.querySelector(".redesign-hero-project span"), c.projectLabel);
    text(hero.querySelector(".redesign-hero-project strong"), project.name);
    text(hero.querySelector(".redesign-hero-project small"), c === copy.vi ? "TP. Hồ Chí Minh · Việt Nam" : `${project.city} · Vietnam`);
    const pause = hero.querySelector(".redesign-hero-pause");
    const paused = hero.dataset.paused === "true";
    const pausedPhoto = hero.querySelector(".redesign-paused-photo");
    if (paused && pausedPhoto.getAttribute("src") !== project.src) pausedPhoto.src = project.src;
    pausedPhoto.hidden = !paused;
    if (pausedPhoto.alt !== `${project.name} — ${c.projectSuffix}`) pausedPhoto.alt = `${project.name} — ${c.projectSuffix}`;
    hero.querySelectorAll('.hero-dots button:not(.redesign-hero-pause)').forEach((button, buttonIndex) => {
      button.classList.toggle("redesign-current", buttonIndex === index);
      button.setAttribute("aria-label", `${c.projectSuffix}: ${heroProjects[buttonIndex].name}`);
      button.setAttribute("aria-current", String(buttonIndex === index));
    });
    const vi = document.querySelector(".locale .active")?.textContent.trim() === "VI";
    pause.setAttribute("aria-label", vi ? (paused ? "Tiếp tục trình chiếu" : "Tạm dừng trình chiếu") : (paused ? "Resume hero slideshow" : "Pause hero slideshow"));
  }

  function activeHeroIndex(hero) {
    return Math.max(0, [...hero.querySelectorAll('.hero-dots button:not(.redesign-hero-pause)')].findIndex((button) => button.classList.contains("active")));
  }

  function prepareProjects(c) {
    const projects = document.querySelector(".project-completion");
    if (!projects) return;
    text(projects.querySelector(".completion-heading .eyebrow"), c.completionEyebrow);
    text(projects.querySelector(".completion-heading h2"), c.completionTitle);
    projects.querySelectorAll(".completion-tab").forEach((tab) => {
      const selected = tab.getAttribute("aria-selected") === "true";
      if (tab.tabIndex !== (selected ? 0 : -1)) tab.tabIndex = selected ? 0 : -1;
    });
    if (!projects.dataset.redesignReady) {
      projects.dataset.redesignReady = "true";
      const tabs = [...projects.querySelectorAll(".completion-tab")];
      projects.querySelector(".completion-tabs").addEventListener("keydown", (event) => {
        const current = tabs.indexOf(event.target);
        if (current < 0) return;
        const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        let next;
        if (event.key in keys) next = (current + keys[event.key] + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[next].click();
        tabs[next].focus();
        enhance();
      });
      projects.addEventListener("click", () => enhance());
    }
    projects.querySelectorAll(".completion-photo").forEach((photo) => {
      if (photo.title !== c.zoom) photo.title = c.zoom;
      // The main image's labels follow the selected gallery photo, not photo 01.
      if (photo.parentElement.dataset.galleryReady === "true" && photo.matches(":first-child")) return;
      if (!photo.dataset.originalAlt) photo.dataset.originalAlt = photo.dataset.lightboxAlt;
      const [projectName, photoName] = photo.dataset.originalAlt.split(" — ");
      const alt = c === copy.vi ? `${projectName} — ${photoNamesVi[photoName] || photoName}` : photo.dataset.originalAlt;
      if (photo.dataset.lightboxAlt !== alt) photo.dataset.lightboxAlt = alt;
      const accessibleLabel = c === copy.vi ? `Xem ảnh ${alt}` : `View ${alt} large`;
      if (photo.getAttribute("aria-label") !== accessibleLabel) photo.setAttribute("aria-label", accessibleLabel);
      const image = photo.querySelector("img");
      if (image && image.alt !== alt) image.alt = alt;
    });
    projects.querySelectorAll(".completion-meta dt, .completion-meta dd").forEach((element) => {
      if (!element.dataset.originalCopy) element.dataset.originalCopy = element.textContent;
      const original = element.dataset.originalCopy;
      text(element, c === copy.vi ? (metadataVi[original] || original) : original);
    });
    projects.querySelectorAll(".completion-pane").forEach((pane) => prepareProjectGallery(pane, c));
  }

  function renderProjectGallery(pane, state) {
    const vi = state.copy === copy.vi;
    const selected = state.photos[state.index];
    const [projectName, photoName] = selected.alt.split(" — ");
    const alt = vi ? `${projectName} — ${photoNamesVi[photoName] || photoName}` : selected.alt;
    const hero = pane.querySelector(".completion-photo:first-child");
    const image = hero.querySelector("img");
    hero.classList.toggle("is-detail-photo", state.index !== 0);
    // Visible large photos must load immediately, including newly selected projects.
    if (!pane.hidden && image.loading !== "eager") image.loading = "eager";
    if (image.getAttribute("src") !== selected.src) image.setAttribute("src", selected.src);
    if (image.alt !== alt) image.alt = alt;
    if (hero.dataset.lightboxSrc !== selected.src) hero.dataset.lightboxSrc = selected.src;
    if (hero.dataset.lightboxAlt !== alt) hero.dataset.lightboxAlt = alt;
    const label = vi ? `Xem ảnh ${alt}` : `View ${alt} large`;
    if (hero.getAttribute("aria-label") !== label) hero.setAttribute("aria-label", label);
    const controls = pane.querySelector(".project-gallery-controls");
    controls.querySelector(".project-gallery-previous").setAttribute("aria-label", vi ? "Ảnh trước" : "Previous photo");
    controls.querySelector(".project-gallery-next").setAttribute("aria-label", vi ? "Ảnh tiếp theo" : "Next photo");
    text(controls.querySelector(".project-gallery-count"), `${String(state.index + 1).padStart(2, "0")} / ${String(state.photos.length).padStart(2, "0")}`);
    const countLabel = vi ? `Ảnh ${state.index + 1} trên ${state.photos.length}` : `Photo ${state.index + 1} of ${state.photos.length}`;
    controls.querySelector(".project-gallery-count").setAttribute("aria-label", countLabel);
    pane.querySelectorAll(".completion-photo:not(:first-child)").forEach((thumbnail, index) => {
      thumbnail.classList.toggle("is-gallery-selected", state.index === index + 1);
    });
  }

  function prepareProjectGallery(pane, c) {
    let state = projectGalleries.get(pane);
    if (!state) {
      const gallery = pane.querySelector(".completion-gallery");
      const photos = [...gallery.querySelectorAll(".completion-photo")].map((photo) => ({
        src: photo.dataset.lightboxSrc,
        alt: photo.dataset.originalAlt || photo.dataset.lightboxAlt,
      }));
      if (photos.length < 2) return;
      state = { photos, index: 0, copy: c };
      projectGalleries.set(pane, state);
      const hero = gallery.querySelector(".completion-photo:first-child");
      hero.id = `${pane.id}-active-photo`;
      const controls = document.createElement("div");
      controls.className = "project-gallery-controls";
      controls.innerHTML = `
        <button type="button" class="project-gallery-previous" aria-controls="${hero.id}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg>
        </button>
        <span class="project-gallery-count" role="status" aria-live="polite" aria-atomic="true"></span>
        <button type="button" class="project-gallery-next" aria-controls="${hero.id}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg>
        </button>`;
      gallery.append(controls);
      gallery.dataset.galleryReady = "true";
      const move = (direction) => {
        state.index = (state.index + direction + state.photos.length) % state.photos.length;
        renderProjectGallery(pane, state);
      };
      controls.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        move(button.classList.contains("project-gallery-next") ? 1 : -1);
      });
      hero.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        event.stopPropagation();
        move(event.key === "ArrowRight" ? 1 : -1);
      });
    }
    state.copy = c;
    renderProjectGallery(pane, state);
  }

  function refineInterface(language) {
    const vi = language === "vi";
    const dialog = document.querySelector(".maker-popup");
    if (dialog) {
      const name = dialog.querySelector(".maker-popup-mark .maker-mark")?.textContent.trim();
      const description = dialog.querySelector(".maker-popup-panel > p:not(.eyebrow)");
      const country = dialog.querySelector(".maker-popup-panel > .eyebrow");
      for (const element of [description, country]) {
        if (element && !element.dataset.originalCopy) element.dataset.originalCopy = element.textContent;
      }
      if (description) text(description, vi ? (makerDescriptionsVi[name] || description.dataset.originalCopy) : description.dataset.originalCopy);
      if (country) text(country, vi ? (countriesVi[country.dataset.originalCopy] || country.dataset.originalCopy) : country.dataset.originalCopy);
      text(dialog.querySelector(".maker-popup-close"), vi ? "Đóng" : "Close");
      dialog.querySelectorAll(".maker-popup-actions a").forEach((link, index) => {
        if (!link.dataset.originalCopy) link.dataset.originalCopy = link.textContent;
        text(link, vi ? (index ? "Liên hệ Ergovn" : (link.getAttribute("href").startsWith("#") ? "Trao đổi nhu cầu" : "Website thương hiệu ↗")) : link.dataset.originalCopy);
      });
    }
    sync(".completion-lightbox-close", vi ? "Đóng" : "Close");
  }

  function refineVietnamese() {
    sync("#makers > .section-title-row .eyebrow", "THƯƠNG HIỆU");
    sync(".selected-products-lede .eyebrow", "DANH MỤC SẢN PHẨM");
    sync("#projects > .section-title-row .eyebrow", "DỰ ÁN ERGOVN ĐÃ THỰC HIỆN");
    sync(".about-copy > p:not(.eyebrow)", "Ergovn cung cấp giải pháp nội thất dự án, từ tư vấn và lựa chọn sản phẩm đến cung ứng và lắp đặt. Chúng tôi làm việc cùng khách hàng, đơn vị thiết kế và nhà sản xuất để đáp ứng yêu cầu sử dụng, ngân sách và tiến độ.");
    sync(".about-project-base > span", "PHỐI HỢP TRIỂN KHAI");
    sync(".about-project-base > p", "Phối hợp với chủ đầu tư, đơn vị thiết kế và các bên liên quan trong quá trình triển khai. Phạm vi dự án gồm văn phòng, cơ sở giáo dục và khách sạn tại Việt Nam và khu vực APAC.");
    document.querySelectorAll(".about-facts small").forEach((element, index) => {
      text(element, ["Am hiểu thị trường Việt Nam", "Kết nối nhà sản xuất trong và ngoài nước", "Văn phòng / Giáo dục / Khách sạn"][index]);
    });
    document.querySelectorAll(".product-tile").forEach((tile, index) => {
      const entry = productCopyVi[index];
      if (!entry) return;
      text(tile.querySelector("div > span"), entry[0]);
      text(tile.querySelector("p"), entry[1]);
    });
    const referenceTitles = ["Nội thất văn phòng", "Buồng cách âm", "Nội thất phòng họp", "Thảm sàn", "Giải pháp công thái học", "Bàn ghế và nội thất rời"];
    document.querySelectorAll(".project-reference strong").forEach((title, index) => {
      text(title, referenceTitles[index]);
    });
  }

  function enhance() {
    const language = document.querySelector(".locale .active")?.textContent.trim().toLowerCase() || "en";
    const c = copy[language] || copy.en;
    prepareNavigation(c);
    prepareHero(c);
    sync(".intro-inner > div:first-child .eyebrow", c.introEyebrow);
    sync(".intro-inner h1", c.introTitle);
    document.querySelector(".intro-inner h1")?.setAttribute("aria-level", "2");
    sync(".intro-copy > p", c.introBody);
    sync("#makers > .section-title-row h2", c.makersTitle);
    sync("#makers > .section-title-row > p", c.makersBody);
    sync(".selected-products-lede h2", c.productsTitle);
    sync(".about-copy h2", c.aboutTitle);
    sync("#projects > .section-title-row h2", c.projectsTitle);
    sync(".maker-reference-heading .eyebrow", c.referenceEyebrow);
    sync(".maker-reference-heading h3", c.referenceTitle);
    const referenceHeading = document.querySelector(".maker-reference-heading");
    if (referenceHeading && !referenceHeading.querySelector(".redesign-reference-note")) {
      const note = document.createElement("p");
      note.className = "redesign-reference-note";
      referenceHeading.append(note);
    }
    sync(".redesign-reference-note", c.referenceNote);
    sync(".contact-copy .eyebrow", c.contactEyebrow);
    sync(".contact-copy h2", c.contactTitle);
    sync(".contact-copy > p:last-of-type", c.contactBody);
    const contact = document.querySelector(".contact-copy");
    if (contact && !contact.querySelector(".redesign-contact-direct")) {
      const direct = document.createElement("div");
      direct.className = "redesign-contact-direct";
      direct.innerHTML = '<p></p><a href="mailto:customerservice@ergovn.com">customerservice@ergovn.com ↗</a><a href="tel:+84903017957">+84 903 017 957</a>';
      contact.append(direct);
    }
    sync(".redesign-contact-direct p", c.contactDirect);
    text(document.querySelectorAll(".about-facts small")[2], language === "vi" ? "Văn phòng / Giáo dục / Khách sạn" : "Office / Education / Hospitality");
    prepareProjects(c);
    refineInterface(language);
    if (language === "vi") refineVietnamese();
  }

  enhance();
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; enhance(); });
  });
  observer.observe(document.getElementById("root"), { childList: true, subtree: true });
})();

