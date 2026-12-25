(function gedverApp() {
  "use strict";

  const Core = window.GedverCore;
  const MapData = window.GedverMapData;
  const STORAGE_KEY = "gedver.locations.v1";
  const LANGUAGE_KEY = "gedver.language.v1";
  const COLOR_MODE_KEY = "gedver.colorMode.v1";
  const COLOR_MODES = ["single", "time", "lineageX", "lineageDepth"];
  const DUTCH = {
    "Language": "Taal",
    "Open GEDCOM": "GEDCOM openen",
    "Import coordinates": "Coördinaten importeren",
    "Export coordinates": "Coördinaten exporteren",
    "Controls": "Bediening",
    "Tree": "Stamboom",
    "Proband": "Proband",
    "Load a GEDCOM": "Laad een GEDCOM",
    "Only proband ancestry": "Alleen voorouders van de proband",
    "Events": "Feiten",
    "Hospitalization": "Ziekenhuisopname",
    "Time animation": "Tijdsanimatie",
    "Play": "Afspelen",
    "Pause": "Pauzeren",
    "Stop": "Stoppen",
    "Show names and facts": "Namen en feiten tonen",
    "Animation year": "Animatiejaar",
    "Dated, mapped ancestor facts only; movement between facts is interpolated.": "Alleen gedateerde feiten van voorouders met coördinaten; beweging tussen feiten is geïnterpoleerd.",
    "No dated, mapped ancestor facts.": "Geen gedateerde feiten van voorouders met coördinaten.",
    "Gray: not in ancestry.": "Grijs: geen voorouder.",
    "Birth": "Geboorte",
    "Marriage": "Huwelijk",
    "Death": "Overlijden",
    "Baptism and other facts": "Doop en overige feiten",
    "Color": "Kleur",
    "Marker color mode": "Kleur van markeringen",
    "Single color": "Eén kleur",
    "Time gradient": "Tijdsverloop",
    "Lineage position": "Positie in de stamboom",
    "Generation depth": "Generatiediepte",
    "Summary": "Overzicht",
    "People": "Personen",
    "Mapped": "Op de kaart",
    "Unmapped": "Zonder coördinaten",
    "Coordinates": "Coördinaten",
    "Clear saved": "Opgeslagen wissen",
    "Map": "Kaart",
    "Zoom in": "Inzoomen",
    "Zoom out": "Uitzoomen",
    "Fit markers": "Alle markeringen tonen",
    "Location markers": "Locatiemarkeringen",
    "No mapped events": "Geen feiten op de kaart",
    "Made with Natural Earth": "Gemaakt met Natural Earth",
    "Selected location": "Geselecteerde plaats",
    "Location": "Plaats",
    "No location selected": "Geen plaats geselecteerd",
    "Click a marker on the map": "Klik op een markering op de kaart",
    "People and facts": "Personen en feiten",
    "Highlighted facts are at this location. People: newest birth first; facts: oldest first.": "Groene feiten vonden hier plaats. Personen: jongste eerst; feiten: oudste eerst.",
    "This page needs JavaScript enabled.": "Deze pagina vereist JavaScript.",
    "No GEDCOM loaded": "Geen GEDCOM geladen",
    "No proband candidates found": "Geen kandidaten voor proband gevonden",
    "No mapped locations": "Geen plaatsen op de kaart",
    "No unmapped locations": "Geen plaatsen zonder coördinaten",
    "Select": "Selecteren",
    "Remove": "Verwijderen",
    "Latitude": "Breedtegraad",
    "Longitude": "Lengtegraad",
    "Update": "Bijwerken",
    "Save": "Opslaan",
    "Coordinates must be valid latitude and longitude values": "Vul geldige breedte- en lengtegraden in",
    "Clear all saved coordinates from this browser?": "Alle opgeslagen coördinaten uit deze browser wissen?",
    "Coordinates are active for this session but could not be saved": "Coördinaten zijn actief voor deze sessie maar konden niet worden opgeslagen",
    "Event time": "Datum van het feit",
    "No date": "Geen datum",
    "All dated events share the same date.": "Alle gedateerde feiten hebben dezelfde datum.",
    "No dated events are available in the current filter.": "Geen gedateerde feiten beschikbaar met de huidige filters.",
    "Paternal side": "Vaderskant",
    "Maternal side": "Moederskant",
    "All scored events have the same lineage position.": "Alle berekende feiten hebben dezelfde positie in de stamboom.",
    "No generation": "Geen generatie",
    "No lineage data is available for the current proband and filters.": "Geen afstammingsgegevens beschikbaar voor de huidige proband en filters.",
    "Load a GEDCOM to compute lineage colors.": "Laad een GEDCOM om afstammingskleuren te berekenen.",
    "Generation 0 (proband)": "Generatie 0 (proband)",
    "Generation {depth}": "Generatie {depth}",
    "{count} events": "{count} feiten",
    "{count} event": "{count} feit",
    "{file} · {count} people{suffix}": "{file} · {count} personen{suffix}",
    "Could not read {file}": "Kon {file} niet lezen",
    "Could not read {file}: {error}": "Kon {file} niet lezen: {error}",
    "Could not import {file}: {error}": "Kon {file} niet importeren: {error}",
    "Imported {count} coordinate rows from {file}": "{count} coördinaten geïmporteerd uit {file}",
    "{count} GEDCOM places are missing from the coordinate table. Check the Unmapped list below.": "{count} GEDCOM-plaatsen ontbreken in de coördinatentabel. Bekijk de lijst Zonder coördinaten hieronder.",
    "Births {birth} · Marriages {marriage} · Deaths {death} · Other facts {other}": "Geboorten {birth} · Huwelijken {marriage} · Overlijdens {death} · Overige feiten {other}",
    "{count} of {total} events have dates; location markers use the latest dated event there.": "{count} van {total} feiten hebben een datum; markeringen gebruiken het recentste gedateerde feit op die plaats.",
    "{count} of {total} events have lineage positions; location markers average events at that place.": "{count} van {total} feiten hebben een positie in de stamboom; markeringen gebruiken het gemiddelde op die plaats.",
    "All scored events are {generation}.": "Alle berekende feiten vallen onder {generation}.",
    "{count} of {total} events have generation depths; lower numbers are closer to the proband.": "{count} van {total} feiten hebben een generatiediepte; lagere getallen staan dichter bij de proband.",
    "Latitude for {place}": "Breedtegraad voor {place}",
    "Longitude for {place}": "Lengtegraad voor {place}",
    "Relation to proband: {relation}": "Verwantschap met proband: {relation}",
    "not in ancestry": "geen voorouder",
    "(unnamed)": "(naamloos)",
    "Baptism": "Doop",
    "Christening": "Doop",
    "Burial": "Begrafenis",
    "Cremation": "Crematie",
    "Residence": "Woonplaats",
    "Move": "Verhuizing",
    "Divorce": "Scheiding",
    "Engagement": "Verloving",
    "Confirmation": "Belijdenis",
    "Occupation": "Beroep",
    "Event": "Gebeurtenis",
    "Fact": "Feit",
    "Partnership": "Partnerschap",
    "Funeral": "Uitvaart",
    "Marriage banns": "Ondertrouw",
    "Scattering of ashes": "Uitstrooien",
    "Emancipation": "Handlichting",
    "to": "tot",
    "between {start} and {end}": "tussen {start} en {end}",
    "proband": "proband",
    "father": "vader",
    "mother": "moeder",
    "paternal": "van vaderskant",
    "maternal": "van moederskant",
    "grandfather": "grootvader",
    "grandmother": "grootmoeder",
    "grandparent": "grootouder",
    "parent": "ouder",
  };

  function loadLanguage() {
    try { return localStorage.getItem(LANGUAGE_KEY) === "nl" ? "nl" : "en"; }
    catch { return "en"; }
  }

  function loadColorMode() {
    try {
      const mode = localStorage.getItem(COLOR_MODE_KEY);
      return COLOR_MODES.includes(mode) ? mode : "single";
    } catch { return "single"; }
  }

  function t(message, values = {}) {
    const translated = state.language === "nl" && Object.hasOwn(DUTCH, message) ? DUTCH[message] : message;
    return translated.replace(/\{(\w+)\}/g, (match, key) => Object.hasOwn(values, key) ? String(values[key]) : match);
  }

  function eventCountLabel(count) {
    return t(count === 1 ? "{count} event" : "{count} events", { count });
  }

  function translateInterface() {
    document.documentElement.lang = state.language;
    el.languageSelect.value = state.language;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.getAttribute("data-i18n"));
    });
    for (const attribute of ["title", "aria-label"]) {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach((node) => {
        node.setAttribute(attribute, t(node.getAttribute(`data-i18n-${attribute}`)));
      });
    }
  }

  function translatedRelation(relation) {
    if (state.language !== "nl") return relation;
    return relation.split(" + ").map((part) => {
      const match = part.match(/^(paternal |maternal )?((?:great-)*)?(grandfather|grandmother|grandparent)$/);
      if (!match) return t(part);
      const count = (match[2] || "").split("great-").length - 1;
      const prefix = count >= 4
        ? `over${String(count).replace(/\d/g, (digit) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(digit)])}`
        : "over".repeat(count);
      return `${prefix}${t(match[3])}${match[1] ? " " + t(match[1].trim()) : ""}`;
    }).join(" + ");
  }

  const TILE_SIZE = 256;
  const MIN_ZOOM = 4.4;
  const MAX_ZOOM = 19;
  const DEFAULT_VIEW = { centerLat: 51.45, centerLng: 8.8, zoom: 5.6 };

  const state = {
    language: loadLanguage(),
    data: null,
    fileName: "",
    probandId: "",
    ancestryOnly: true,
    filters: {
      birth: true,
      marriage: true,
      death: true,
    },
    colorMode: loadColorMode(),
    singleColor: "#d7263d",
    locations: loadStoredLocations(),
    groups: [],
    viewerGroups: [],
    visibleEvents: [],
    allEvents: [],
    ancestry: new Map(),
    selectedPlace: "",
    placeListMode: "unmapped",
    view: { ...DEFAULT_VIEW },
    dragging: null,
    animation: { tracks: [], min: 0, max: 0, time: null, frame: null, lastFrame: null },
    basemap: buildMapData(MapData),
  };

  const el = {
    animationPlay: byId("animationPlay"),
    animationStop: byId("animationStop"),
    animationTime: byId("animationTime"),
    animationNames: byId("animationNames"),
    animationYear: byId("animationYear"),
    animationLayer: byId("animationLayer"),
    languageSelect: byId("languageSelect"),
    statusLine: byId("statusLine"),
    gedcomFile: byId("gedcomFile"),
    locationFile: byId("locationFile"),
    exportLocations: byId("exportLocations"),
    probandSelect: byId("probandSelect"),
    ancestryOnly: byId("ancestryOnly"),
    filterBirth: byId("filterBirth"),
    filterMarriage: byId("filterMarriage"),
    filterDeath: byId("filterDeath"),
    filterOther: byId("filterOther"),
    colorLegend: byId("colorLegend"),
    colorLegendTitle: byId("colorLegendTitle"),
    colorLegendRamp: byId("colorLegendRamp"),
    colorLegendMin: byId("colorLegendMin"),
    colorLegendMax: byId("colorLegendMax"),
    colorLegendNote: byId("colorLegendNote"),
    peopleCount: byId("peopleCount"),
    eventCount: byId("eventCount"),
    mappedCount: byId("mappedCount"),
    unmappedCount: byId("unmappedCount"),
    eventBreakdown: byId("eventBreakdown"),
    missingLocationNotice: byId("missingLocationNotice"),
    showUnmapped: byId("showUnmapped"),
    showMapped: byId("showMapped"),
    clearLocations: byId("clearLocations"),
    placeList: byId("placeList"),
    mapViewport: byId("mapViewport"),
    offlineLayer: byId("offlineLayer"),
    markerLayer: byId("markerLayer"),
    mapEmpty: byId("mapEmpty"),
    zoomIn: byId("zoomIn"),
    zoomOut: byId("zoomOut"),
    fitMap: byId("fitMap"),
    selectedPlaceTitle: byId("selectedPlaceTitle"),
    selectedPlaceMeta: byId("selectedPlaceMeta"),
    eventList: byId("eventList"),
    selectedCoordinates: byId("selectedCoordinates"),
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function init() {
    translateInterface();
    el.languageSelect.addEventListener("change", () => {
      state.language = el.languageSelect.value === "nl" ? "nl" : "en";
      try { localStorage.setItem(LANGUAGE_KEY, state.language); } catch { /* Session setting still works. */ }
      translateInterface();
      populateProbandSelect();
      renderAll();
    });
    el.gedcomFile.addEventListener("change", onGedcomFile);
    el.locationFile.addEventListener("change", onLocationFile);
    el.exportLocations.addEventListener("click", exportLocations);
    el.probandSelect.addEventListener("change", () => {
      state.probandId = el.probandSelect.value;
      recalculate(true);
    });
    el.ancestryOnly.addEventListener("change", () => {
      state.ancestryOnly = el.ancestryOnly.checked;
      recalculate(true);
    });
    el.filterBirth.addEventListener("change", updateFilters);
    el.filterMarriage.addEventListener("change", updateFilters);
    el.filterDeath.addEventListener("change", updateFilters);
    el.filterOther.addEventListener("change", () => recalculate(false));
    document.querySelectorAll("input[name='colorMode']").forEach((input) => {
      input.checked = input.value === state.colorMode;
      input.addEventListener("change", () => {
        if (input.checked) {
          state.colorMode = input.value;
          try { localStorage.setItem(COLOR_MODE_KEY, state.colorMode); } catch { /* Session setting still works. */ }
          renderColorLegend();
          renderMap();
        }
      });
    });
    el.showUnmapped.addEventListener("click", () => {
      state.placeListMode = "unmapped";
      renderPlaceList();
    });
    el.showMapped.addEventListener("click", () => {
      state.placeListMode = "mapped";
      renderPlaceList();
    });
    el.clearLocations.addEventListener("click", clearLocations);
    el.zoomIn.addEventListener("click", () => zoomBy(1));
    el.zoomOut.addEventListener("click", () => zoomBy(-1));
    el.fitMap.addEventListener("click", fitToMarkers);

    el.mapViewport.addEventListener("pointerdown", onPointerDown);
    el.mapViewport.addEventListener("pointermove", onPointerMove);
    el.mapViewport.addEventListener("pointerup", onPointerUp);
    el.mapViewport.addEventListener("pointercancel", onPointerUp);
    el.mapViewport.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", debounce(() => renderMap(), 100));

    el.animationPlay.addEventListener("click", toggleAnimation);
    el.animationStop.addEventListener("click", () => { stopAnimation(); renderMap(); });
    el.animationNames.addEventListener("change", renderAnimation);
    el.animationTime.addEventListener("input", () => {
      pauseAnimation();
      state.animation.time = Number(el.animationTime.value);
      renderAnimation();
    });
    renderAll();
  }

  function onGedcomFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state.data = Core.parseGedcom(String(reader.result || ""));
        state.fileName = file.name;
        state.selectedPlace = "";
        populateProbandSelect();
        recalculate(true);
      } catch (error) {
        showStatus(t("Could not read {file}: {error}", { file: file.name, error: error.message }));
      }
    };
    reader.onerror = () => showStatus(t("Could not read {file}", { file: file.name }));
    reader.readAsText(file, "UTF-8");
  }

  function onLocationFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = parseLocationImport(String(reader.result || ""), file.name);
        state.locations = { ...state.locations, ...imported };
        saveStoredLocations(state.locations);
        recalculate(true);
        showStatus(t("Imported {count} coordinate rows from {file}", { count: Object.keys(imported).length, file: file.name }));
      } catch (error) {
        showStatus(t("Could not import {file}: {error}", { file: file.name, error: error.message }));
      } finally {
        el.locationFile.value = "";
      }
    };
    reader.onerror = () => showStatus(t("Could not read {file}", { file: file.name }));
    reader.readAsText(file, "UTF-8");
  }

  function populateProbandSelect() {
    el.probandSelect.innerHTML = "";
    if (!state.data || state.data.individuals.size === 0) {
      el.probandSelect.disabled = true;
      el.probandSelect.append(new Option(t("No proband candidates found"), ""));
      state.probandId = "";
      return;
    }

    const people = Array.from(state.data.individuals.values()).sort((a, b) => {
      const nameCompare = a.name.display.localeCompare(b.name.display);
      return nameCompare || a.id.localeCompare(b.id);
    });

    for (const person of people) {
      el.probandSelect.append(new Option(`${person.name.display === "(unnamed)" ? t("(unnamed)") : person.name.display} (${person.id.replace(/^I(?=\d)/, "")})`, individualProbandValue(person.id)));
    }

    const normalizedSelection = normalizeProbandSelection(state.probandId);
    state.probandId = normalizedSelection || individualProbandValue(people[0].id);
    el.probandSelect.value = state.probandId;
    el.probandSelect.disabled = false;
  }

  function individualProbandValue(id) {
    return `INDI:${id}`;
  }

  function parseProbandValue(value) {
    const raw = String(value || "");
    const match = raw.match(/^INDI:(.*)$/);
    if (match) return { type: "INDI", id: match[1] };
    return { type: "INDI", id: raw };
  }

  function normalizeProbandSelection(value) {
    if (!state.data || !value) return "";
    const parsed = parseProbandValue(value);
    if (parsed.type === "INDI" && state.data.individuals.has(parsed.id)) {
      return individualProbandValue(parsed.id);
    }
    return "";
  }

  function selectedIndividualProbandId() {
    if (!state.data) return "";
    const parsed = parseProbandValue(state.probandId);
    if (parsed.type === "INDI") {
      return state.data.individuals.has(parsed.id) ? parsed.id : "";
    }
    return "";
  }

  function selectedProbandLabel() {
    if (!state.data) return "";
    const parsed = parseProbandValue(state.probandId);
    if (parsed.type === "INDI") {
      const person = state.data.individuals.get(parsed.id);
      return person ? person.name.display : "";
    }
    return "";
  }

  function updateFilters() {
    state.filters.birth = el.filterBirth.checked;
    state.filters.marriage = el.filterMarriage.checked;
    state.filters.death = el.filterDeath.checked;
    recalculate(false);
  }

  function recalculate(shouldFit) {
    stopAnimation();
    if (!state.data) {
      state.visibleEvents = [];
      state.groups = [];
      state.viewerGroups = [];
      renderAll();
      return;
    }

    const probandIndividualId = selectedIndividualProbandId();
    const result = Core.extractEvents(state.data, {
      ...state.filters,
      ancestryOnly: state.ancestryOnly && Boolean(probandIndividualId),
      probandId: probandIndividualId,
    });
    state.allEvents = Core.extractEvents(state.data, {
      ancestryOnly: false, probandId: probandIndividualId, includeWithoutPlace: true,
    }).events;
    state.ancestry = result.ancestry;
    state.visibleEvents = result.events.filter((event) =>
      ["birth", "marriage", "death"].includes(event.type) || el.filterOther.checked);
    const previousSelection = state.viewerGroups.find((group) => group.places.includes(state.selectedPlace));
    state.groups = Core.groupEventsByLocation(state.visibleEvents, state.locations);

    state.viewerGroups = Core.mergeLocationGroups(state.groups);
    if (state.selectedPlace && !state.viewerGroups.some((group) => group.places.includes(state.selectedPlace))) {
      const replacement = state.viewerGroups.find((group) =>
        group.places.some((place) => previousSelection?.places.includes(place)));
      state.selectedPlace = replacement ? replacement.places[0] : "";
    }

    state.animation.tracks = Core.ancestorTracks(state.groups, state.ancestry);
    const stops = state.animation.tracks.flatMap((track) => track.stops);
    state.animation.min = stops.length ? Math.min(...stops.map((stop) => stop.time)) : 0;
    state.animation.max = stops.length ? Math.max(...stops.map((stop) => stop.time)) : 0;
    renderAll();
    if (shouldFit) fitToMarkers();
  }

  function renderAll() {
    renderStatus();
    renderSummary();
    renderColorLegend();
    renderPlaceList();
    renderSidebar();
    renderMap();
  }

  function renderStatus() {
    if (!state.data) {
      showStatus(t("No GEDCOM loaded"));
      return;
    }
    const label = selectedProbandLabel();
    const suffix = label ? ` · proband: ${label}` : "";
    showStatus(t("{file} · {count} people{suffix}", { file: state.fileName || "GEDCOM", count: state.data.individuals.size, suffix }));
  }

  function showStatus(message) {
    el.statusLine.textContent = message;
  }

  function renderSummary() {
    const mapped = eventCountForGroups(state.groups.filter((group) => group.coordinates));
    const unmapped = state.visibleEvents.length - mapped;
    const unmappedPlaces = state.groups.filter((group) => !group.coordinates);
    el.peopleCount.textContent = peopleCountForEvents(state.visibleEvents).toLocaleString();
    el.eventCount.textContent = state.visibleEvents.length.toLocaleString();
    el.mappedCount.textContent = mapped.toLocaleString();
    el.unmappedCount.textContent = unmapped.toLocaleString();
    el.eventBreakdown.textContent = eventBreakdownText(state.visibleEvents);
    el.missingLocationNotice.classList.toggle("hidden", !unmappedPlaces.length);
    el.missingLocationNotice.textContent = unmappedPlaces.length
      ? t("{count} GEDCOM places are missing from the coordinate table. Check the Unmapped list below.", { count: unmappedPlaces.length.toLocaleString() })
      : "";
  }

  function eventCountForGroups(groups) {
    return groups.reduce((sum, group) => sum + group.events.length, 0);
  }

  function peopleCountForEvents(events) {
    const people = new Set();
    for (const event of events) {
      for (const personId of event.people || []) {
        if (personId) people.add(personId);
      }
    }
    return people.size;
  }

  function eventBreakdownText(events) {
    if (!events.length) return "";
    const counts = events.reduce(
      (total, event) => {
        total[event.type] = (total[event.type] || 0) + 1;
        return total;
      },
      { birth: 0, marriage: 0, death: 0 },
    );
    const other = events.length - counts.birth - counts.marriage - counts.death;
    return t("Births {birth} · Marriages {marriage} · Deaths {death} · Other facts {other}", { birth: counts.birth.toLocaleString(), marriage: counts.marriage.toLocaleString(), death: counts.death.toLocaleString(), other: other.toLocaleString() });
  }

  function renderColorLegend() {
    if (state.colorMode === "single") {
      el.colorLegend.classList.add("hidden");
      return;
    }

    const context = Core.colorContext(state.visibleEvents, state.singleColor);
    const info = colorLegendInfo(state.colorMode, context);
    el.colorLegend.classList.remove("hidden");
    el.colorLegendTitle.textContent = info.title;
    el.colorLegendRamp.style.background = `linear-gradient(90deg, ${context.palette.join(", ")})`;
    el.colorLegendRamp.classList.toggle("is-muted", !info.usable);
    el.colorLegendMin.textContent = info.minLabel;
    el.colorLegendMax.textContent = info.maxLabel;
    el.colorLegendNote.textContent = info.note + (state.colorMode.startsWith("lineage") ? ` ${t("Gray: not in ancestry.")}` : "");
  }

  function colorLegendInfo(mode, context) {
    if (mode === "time") {
      const same = context.dateCount > 0 && context.minDate === context.maxDate;
      return {
        title: t("Event time"),
        minLabel: context.minDateLabel.replace(" to ", ` ${t("to")} `) || t("No date"),
        maxLabel: context.maxDateLabel.replace(" to ", ` ${t("to")} `) || t("No date"),
        usable: context.dateCount > 0,
        note: context.dateCount
          ? same
            ? t("All dated events share the same date.")
            : t("{count} of {total} events have dates; location markers use the latest dated event there.", { count: context.dateCount, total: context.totalEvents })
          : t("No dated events are available in the current filter."),
      };
    }

    if (mode === "lineageX") {
      const same = context.lineageXCount > 0 && context.minLineageX === context.maxLineageX;
      return {
        title: t("Lineage position"),
        minLabel: t("Paternal side"),
        maxLabel: t("Maternal side"),
        usable: context.lineageXCount > 0,
        note: context.lineageXCount
          ? same
            ? t("All scored events have the same lineage position.")
            : t("{count} of {total} events have lineage positions; location markers average events at that place.", { count: context.lineageXCount, total: context.totalEvents })
          : lineageUnavailableNote(),
      };
    }

    const same = context.lineageDepthCount > 0 && context.minDepth === context.maxDepth;
    return {
      title: t("Generation depth"),
      minLabel: context.lineageDepthCount ? generationLabel(context.maxDepth) : t("No generation"),
      maxLabel: context.lineageDepthCount ? generationLabel(context.minDepth) : t("No generation"),
      usable: context.lineageDepthCount > 0,
      note: context.lineageDepthCount
        ? same
          ? t("All scored events are {generation}.", { generation: generationLabel(context.minDepth).toLowerCase() })
          : t("{count} of {total} events have generation depths; lower numbers are closer to the proband.", { count: context.lineageDepthCount, total: context.totalEvents })
        : lineageUnavailableNote(),
    };
  }

  function lineageUnavailableNote() {
    return state.data
      ? t("No lineage data is available for the current proband and filters.")
      : t("Load a GEDCOM to compute lineage colors.");
  }

  function generationLabel(depth) {
    return Number(depth) === 0 ? t("Generation 0 (proband)") : t("Generation {depth}", { depth: Number(depth).toLocaleString() });
  }

  function renderPlaceList() {
    el.placeList.innerHTML = "";
    const targetMapped = state.placeListMode === "mapped";
    const rows = state.groups
      .filter((group) => Boolean(group.coordinates) === targetMapped)
      .sort((a, b) => b.events.length - a.events.length || a.place.localeCompare(b.place));

    if (!rows.length) {
      const empty = document.createElement("div");
      empty.className = "subtle";
      empty.textContent = targetMapped ? t("No mapped locations") : t("No unmapped locations");
      el.placeList.append(empty);
      return;
    }

    for (const group of rows) {
      el.placeList.append(renderPlaceRow(group, targetMapped));
    }
  }

  function renderPlaceRow(group, isMapped) {
    const row = document.createElement("div");
    row.className = "place-row";

    const header = document.createElement("header");
    const title = document.createElement("strong");
    title.textContent = group.place;
    const count = document.createElement("span");
    count.className = "badge";
    count.textContent = eventCountLabel(group.events.length);
    header.append(title, count);
    row.append(header);

    row.append(renderCoordinateEditor(group, isMapped));

    if (isMapped) {
      const actions = document.createElement("div");
      actions.className = "button-row";
      const select = document.createElement("button");
      select.type = "button";
      select.textContent = t("Select");
      select.addEventListener("click", () => selectPlace(group.place));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = t("Remove");
      remove.addEventListener("click", () => removeCoordinate(group.place));
      actions.append(select, remove);
      row.append(actions);
    }

    return row;
  }

  function renderCoordinateEditor(group, isMapped) {
    const grid = document.createElement("form");
    grid.className = "coordinate-grid";
    const lat = document.createElement("input");
    lat.type = "number";
    lat.step = "any";
    lat.min = "-90";
    lat.max = "90";
    lat.required = true;
    lat.setAttribute("aria-label", t("Latitude for {place}", { place: group.place }));
    lat.placeholder = t("Latitude");
    lat.value = group.coordinates ? group.coordinates.lat : "";
    const lng = document.createElement("input");
    lng.type = "number";
    lng.step = "any";
    lng.min = "-180";
    lng.max = "180";
    lng.required = true;
    lng.setAttribute("aria-label", t("Longitude for {place}", { place: group.place }));
    lng.placeholder = t("Longitude");
    lng.value = group.coordinates ? group.coordinates.lng : "";
    const save = document.createElement("button");
    save.type = "submit";
    save.textContent = isMapped ? t("Update") : t("Save");
    grid.addEventListener("submit", (event) => {
      event.preventDefault();
      saveCoordinate(group.places || [group.place], lat.value, lng.value);
    });
    const latLabel = document.createElement("label");
    latLabel.textContent = t("Latitude");
    latLabel.append(lat);
    const lngLabel = document.createElement("label");
    lngLabel.textContent = t("Longitude");
    lngLabel.append(lng);
    grid.append(latLabel, lngLabel, save);
    return grid;
  }

  function saveCoordinate(places, latValue, lngValue) {
    const lat = Number(latValue);
    const lng = Number(lngValue);
    if (!String(latValue).trim() || !String(lngValue).trim() || !Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) {
      showStatus(t("Coordinates must be valid latitude and longitude values"));
      return;
    }
    for (const place of places) state.locations[place] = { lat, lng };
    saveStoredLocations(state.locations);
    recalculate(false);
  }

  function removeCoordinate(place) {
    delete state.locations[place];
    saveStoredLocations(state.locations);
    recalculate(true);
  }

  function clearLocations() {
    if (!Object.keys(state.locations).length) return;
    if (!window.confirm(t("Clear all saved coordinates from this browser?"))) return;
    state.locations = {};
    saveStoredLocations(state.locations);
    recalculate(true);
  }

  function renderSidebar() {
    const group = state.viewerGroups.find((item) => item.places.includes(state.selectedPlace)) || null;
    el.eventList.innerHTML = "";
    el.selectedCoordinates.innerHTML = "";

    if (!group) {
      el.selectedPlaceTitle.textContent = t("No location selected");
      el.selectedPlaceMeta.textContent = t("Click a marker on the map");
      return;
    }

    el.selectedPlaceTitle.textContent = group.place;
    el.selectedPlaceMeta.textContent = eventCountLabel(group.events.length);
    el.selectedCoordinates.append(renderCoordinateEditor(group, Boolean(group.coordinates)));
    const people = Core.peopleAtLocation(group, state.allEvents, state.data, state.ancestry, state.locations);
    for (const person of people) {
      const row = document.createElement("div");
      row.className = "event-row";
      const name = document.createElement("strong");
      name.textContent = person.name === "(unnamed)" ? t("(unnamed)") : person.name;
      const relation = document.createElement("div");
      relation.className = "subtle";
      relation.textContent = t("Relation to proband: {relation}", { relation: person.relation ? translatedRelation(person.relation) : t("not in ancestry") });
      row.append(name, relation);
      for (const event of person.events) {
        const local = Core.eventAtLocation(event, group, state.locations);
        const fact = document.createElement("div");
        fact.className = `event-meta ${local ? "is-local" : "is-elsewhere"}`;
        const dateLabel = (event.dateLabel || "")
          .replace(/^between (.+) and (.+)$/, (_, start, end) => t("between {start} and {end}", { start, end }))
          .replace(" to ", ` ${t("to")} `);
        const partners = event.familyId ? event.people.filter((id) => id !== person.id)
          .map((id) => state.data.individuals.get(id)?.name.display || t("(unnamed)")).join(" + ") : "";
        const parts = [dateLabel, event.place, partners, event.details, event.notes].filter(Boolean);
        const label = t(event.label);
        fact.textContent = parts.length ? `${label}${dateLabel || event.place || partners ? " · " : ": "}${parts.join(" · ")}` : label;
        if (event.date?.raw) fact.title = event.date.raw;
        row.append(fact);
      }
      el.eventList.append(row);
    }
  }

  function renderMap() {
    const rect = el.mapViewport.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    el.offlineLayer.setAttribute("width", String(width));
    el.offlineLayer.setAttribute("height", String(height));
    el.offlineLayer.setAttribute("viewBox", `0 0 ${width} ${height}`);
    el.markerLayer.setAttribute("width", String(width));
    el.markerLayer.setAttribute("height", String(height));
    el.markerLayer.setAttribute("viewBox", `0 0 ${width} ${height}`);

    drawOfflineLayer(width, height);
    renderMarkers(width, height);
    renderAnimation();
  }

  function drawOfflineLayer(width, height) {
    const parts = [];
    parts.push(`<rect x="0" y="0" width="${width}" height="${height}" fill="#cfe3ee"></rect>`);
    drawBasemap(parts, width, height);

    const longitudeStep = gridStepForZoom(state.view.zoom);
    const latitudeStep = longitudeStep;
    const bounds = screenBounds(width, height);

    for (let lng = Math.floor(bounds.minLng / longitudeStep) * longitudeStep; lng <= bounds.maxLng; lng += longitudeStep) {
      const a = latLngToScreen(clampLat(bounds.minLat), lng, width, height);
      const b = latLngToScreen(clampLat(bounds.maxLat), lng, width, height);
      parts.push(`<line class="map-grid" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"></line>`);
      if (a.x > 24 && a.x < width - 24) {
        parts.push(`<text class="map-label" x="${a.x.toFixed(1)}" y="18" text-anchor="middle">${formatLng(lng)}</text>`);
      }
    }

    for (let lat = Math.floor(bounds.minLat / latitudeStep) * latitudeStep; lat <= bounds.maxLat; lat += latitudeStep) {
      const a = latLngToScreen(lat, bounds.minLng, width, height);
      const b = latLngToScreen(lat, bounds.maxLng, width, height);
      parts.push(`<line class="map-grid" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"></line>`);
      if (a.y > 18 && a.y < height - 12) {
        parts.push(`<text class="map-label" x="8" y="${(a.y - 4).toFixed(1)}">${formatLat(lat)}</text>`);
      }
    }

    drawMapLabels(parts, width, height, bounds);
    el.offlineLayer.innerHTML = parts.join("");
  }

  function drawBasemap(parts, width, height) {
    if (!state.basemap) return;
    const bounds = paddedScreenBounds(width, height);
    const detailRegions = visibleDetailRegions(bounds);

    if (!detailRegions.length) {
      return;
    }

    for (const region of detailRegions) {
      const level = detailLevelForRegion(region);
      const detailLand = pathForPolygons(level.countries, width, height, bounds, { close: true });
      const detailWater = pathForPolygons(level.water, width, height, bounds, { close: true });
      const detailBorders = pathForPolygons(level.countries, width, height, bounds, { close: false });
      const provinceBorders = pathForPolygons(level.provinces, width, height, bounds, { close: false });
      if (detailLand) parts.push(`<path class="map-detail-land" d="${detailLand}"></path>`);
      if (detailWater) parts.push(`<path class="map-detail-water" d="${detailWater}"></path>`);
      if (detailBorders) {
        parts.push(`<path class="map-detail-border" d="${detailBorders}"></path>`);
      }
      if (provinceBorders) {
        parts.push(`<path class="map-province-border" d="${provinceBorders}"></path>`);
      }
    }
  }

  // Cache Mercator coordinates while panning at the same zoom level.
  const projectedRingCache = { zoom: null, rings: new WeakMap() };

  function pathForPolygons(polygons, width, height, bounds, options) {
    if (projectedRingCache.zoom !== state.view.zoom) {
      projectedRingCache.zoom = state.view.zoom;
      projectedRingCache.rings = new WeakMap();
    }
    const center = project(state.view.centerLat, state.view.centerLng, state.view.zoom);
    const world = TILE_SIZE * Math.pow(2, state.view.zoom);
    // Keep artificial fill edges outside the viewport, including their strokes.
    const clip = { minX: -64, minY: -64, maxX: width + 64, maxY: height + 64 };
    const pathParts = [];
    const minPointDistance = pointDistanceForZoom(state.view.zoom);
    const write = (point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
    for (const polygon of polygons) {
      if (!bboxIntersects(polygon.bbox, bounds)) continue;
      for (const ring of polygon.rings) {
        let projected = projectedRingCache.rings.get(ring);
        if (!projected) {
          projected = ring.map(([lng, lat]) => project(lat, lng, state.view.zoom));
          projectedRingCache.rings.set(ring, projected);
        }
        const points = [];
        for (let index = 0; index < projected.length; index++) {
          const point = projected[index];
          let dx = point.x - center.x;
          if (dx > world / 2) dx -= world;
          if (dx < -world / 2) dx += world;
          const screen = { x: width / 2 + dx, y: height / 2 + point.y - center.y };
          const last = points[points.length - 1];
          if (index < projected.length - 1 && last &&
              Math.abs(screen.x - last.x) < minPointDistance && Math.abs(screen.y - last.y) < minPointDistance) continue;
          points.push(screen);
        }
        if (options.close) {
          const clipped = clipMapRing(points, clip);
          if (clipped.length >= 3) pathParts.push(`M${clipped.map(write).join("L")}Z`);
        } else {
          // Clip original border segments separately: polygon clipping introduces
          // viewport edges that must never appear as country/province borders.
          let previousEnd = "";
          for (let index = 1; index < points.length; index++) {
            const segment = clipMapSegment(points[index - 1], points[index], clip);
            if (!segment) { previousEnd = ""; continue; }
            const [a, b] = segment.map(write);
            pathParts.push(`${a === previousEnd ? "" : `M${a}`}L${b}`);
            previousEnd = b;
          }
        }
      }
    }
    return pathParts.join("");
  }

  function clipMapRing(points, bounds) {
    // Sutherland–Hodgman clipping preserves closed fills and their holes.
    for (const [axis, edge, direction] of [
      ["x", bounds.minX, 1], ["x", bounds.maxX, -1],
      ["y", bounds.minY, 1], ["y", bounds.maxY, -1],
    ]) {
      const output = [];
      if (!points.length) return output;
      let previous = points[points.length - 1];
      let previousInside = (previous[axis] - edge) * direction >= 0;
      for (const point of points) {
        const inside = (point[axis] - edge) * direction >= 0;
        if (inside !== previousInside) {
          const fraction = (edge - previous[axis]) / (point[axis] - previous[axis]);
          output.push({
            x: previous.x + (point.x - previous.x) * fraction,
            y: previous.y + (point.y - previous.y) * fraction,
          });
        }
        if (inside) output.push(point);
        previous = point;
        previousInside = inside;
      }
      points = output;
    }
    return points;
  }

  function clipMapSegment(a, b, bounds) {
    // Liang–Barsky clipping also handles edges crossing the whole viewport.
    let start = 0;
    let end = 1;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    for (const [p, q] of [
      [-dx, a.x - bounds.minX], [dx, bounds.maxX - a.x],
      [-dy, a.y - bounds.minY], [dy, bounds.maxY - a.y],
    ]) {
      if (p === 0) { if (q < 0) return null; continue; }
      const fraction = q / p;
      if (p < 0) start = Math.max(start, fraction);
      else end = Math.min(end, fraction);
      if (start > end) return null;
    }
    return [{ x: a.x + start * dx, y: a.y + start * dy }, { x: a.x + end * dx, y: a.y + end * dy }];
  }

  function paddedScreenBounds(width, height) {
    const bounds = screenBounds(width, height);
    const latPad = Math.max(2, (bounds.maxLat - bounds.minLat) * 0.15);
    const lngPad = Math.max(2, (bounds.maxLng - bounds.minLng) * 0.15);
    return {
      minLat: Math.max(-90, bounds.minLat - latPad),
      maxLat: Math.min(90, bounds.maxLat + latPad),
      minLng: bounds.minLng - lngPad,
      maxLng: bounds.maxLng + lngPad,
    };
  }

  function bboxIntersects(bbox, bounds) {
    if (!bbox || !bounds) return true;
    if (bounds.maxLng - bounds.minLng >= 320) return true;
    return bbox.maxLat >= bounds.minLat && bbox.minLat <= bounds.maxLat && bbox.maxLng >= bounds.minLng && bbox.minLng <= bounds.maxLng;
  }

  function pointDistanceForZoom(zoom) {
    if (zoom < 3) return 1.1;
    if (zoom < 5) return 0.8;
    if (zoom < 7) return 0.45;
    if (zoom < 9) return 0.2;
    return 0.08;
  }

  function visibleDetailRegions(bounds) {
    if (!state.basemap) return [];
    return state.basemap.regions.filter((region) => bboxIntersects(region.bbox, bounds));
  }

  function detailLevelForRegion(region) {
    const levels = region.levels && region.levels.length ? region.levels : [{ minZoom: 4.4, countries: region.countries || [] }];
    let selected = levels[0];
    for (const level of levels) {
      if (state.view.zoom >= level.minZoom) selected = level;
    }
    return selected;
  }

  function drawMapLabels(parts, width, height, bounds) {
    const placed = [];
    const visibleLabels = [];
    for (const region of visibleDetailRegions(bounds)) {
      for (const label of region.labels || []) {
        if (state.view.zoom < label.minZoom) continue;
        if (label.lat < bounds.minLat || label.lat > bounds.maxLat || label.lng < bounds.minLng || label.lng > bounds.maxLng) continue;
        visibleLabels.push(label);
      }
    }

    visibleLabels.sort((a, b) => (a.rank || 9) - (b.rank || 9) || a.minZoom - b.minZoom || a.name.localeCompare(b.name));

    for (const label of visibleLabels) {
      const point = latLngToScreen(label.lat, label.lng, width, height);
      const labelBounds = cityLabelBounds(label.name, point);
      if (point.x < -20 || point.x > width + 20 || point.y < -20 || point.y > height + 20) continue;
      if (placed.some((item) => rectsOverlap(item, labelBounds))) continue;
      placed.push(labelBounds);
      parts.push(`<circle class="map-city-dot" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="2.1"></circle>`);
      parts.push(`<text class="map-city-label" x="${(point.x + 5).toFixed(1)}" y="${(point.y - 5).toFixed(1)}">${escapeSvg(label.name)}</text>`);
    }
  }

  function cityLabelBounds(name, point) {
    const textWidth = Math.max(28, String(name).length * 6.4);
    return {
      left: point.x - 4,
      right: point.x + textWidth + 10,
      top: point.y - 18,
      bottom: point.y + 5,
    };
  }

  function rectsOverlap(a, b) {
    return a.left <= b.right && a.right >= b.left && a.top <= b.bottom && a.bottom >= b.top;
  }

  function escapeSvg(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMarkers(width, height) {
    el.markerLayer.innerHTML = "";
    const mappedGroups = state.viewerGroups.filter((group) => group.coordinates);
    el.mapEmpty.classList.toggle("hidden", mappedGroups.length > 0);
    const context = Core.colorContext(state.visibleEvents, state.singleColor);

    for (const group of mappedGroups) {
      const point = latLngToScreen(group.coordinates.lat, group.coordinates.lng, width, height);
      if (point.x < -50 || point.x > width + 50 || point.y < -50 || point.y > height + 50) continue;

      const marker = document.createElementNS("http://www.w3.org/2000/svg", "g");
      marker.classList.add("marker");
      if (group.places.includes(state.selectedPlace)) marker.classList.add("is-selected");
      marker.setAttribute("transform", `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`);
      marker.setAttribute("tabindex", "0");
      marker.setAttribute("role", "button");
      marker.setAttribute("aria-label", `${group.place}, ${eventCountLabel(group.events.length)}`);

      const radius = Math.max(15, Math.min(30, 12 + Math.sqrt(group.events.length) * 4));
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", String(radius));
      circle.setAttribute("fill", Core.colorForGroup(group, state.colorMode, context));
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.textContent = String(group.events.length);
      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `${group.place}: ${eventCountLabel(group.events.length)}`;

      marker.append(title, circle, text);
      marker.addEventListener("click", () => selectPlace(group.places[0]));
      marker.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectPlace(group.places[0]);
        }
      });
      el.markerLayer.append(marker);
    }
  }

  function pauseAnimation() {
    if (state.animation.frame != null) window.cancelAnimationFrame(state.animation.frame);
    state.animation.frame = null;
    state.animation.lastFrame = null;
  }

  function stopAnimation() {
    pauseAnimation();
    state.animation.time = null;
  }

  const PLAYBACK_MS = 30000;

  function toggleAnimation() {
    const animation = state.animation;
    if (animation.frame != null) {
      pauseAnimation();
      renderAnimation();
      return;
    }
    if (!animation.tracks.length) return;
    if (animation.time == null || animation.time >= animation.max) animation.time = animation.min;
    const tick = (timestamp) => {
      if (animation.lastFrame != null) {
        animation.time = Math.min(animation.max, animation.time + (timestamp - animation.lastFrame) / PLAYBACK_MS * (animation.max - animation.min));
      }
      animation.lastFrame = timestamp;
      if (animation.time < animation.max) animation.frame = window.requestAnimationFrame(tick);
      else pauseAnimation();
      renderAnimation();
    };
    animation.frame = window.requestAnimationFrame(tick);
    renderAnimation();
  }

  function renderAnimation() {
    const animation = state.animation;
    const active = animation.time != null;
    el.animationPlay.disabled = !animation.tracks.length;
    el.animationStop.disabled = !active;
    el.animationTime.disabled = !animation.tracks.length;
    el.animationPlay.textContent = t(animation.frame != null ? "Pause" : "Play");
    el.animationTime.min = String(animation.min);
    el.animationTime.max = String(animation.max);
    el.animationTime.value = String(animation.time ?? animation.min);
    el.animationYear.textContent = animation.tracks.length
      ? String(Math.floor(((animation.time ?? animation.min) - 32) / 372))
      : t("No dated, mapped ancestor facts.");
    el.markerLayer.style.opacity = active ? "0.2" : "1";
    el.animationLayer.innerHTML = "";
    if (!active) return;
    const { width, height } = el.mapViewport.getBoundingClientRect();
    el.animationLayer.setAttribute("viewBox", `0 0 ${width} ${height}`);
    const context = Core.colorContext(state.visibleEvents, state.singleColor);
    const groups = new Map();
    // Keep the final fact visible for 600 ms even when playback skips its exact date.
    const linger = (animation.max - animation.min) * 600 / PLAYBACK_MS;
    for (const track of animation.tracks) {
      const end = track.stops[track.stops.length - 1].time;
      if (animation.time > end + linger) continue;
      const position = Core.trackPosition(track.stops, Math.min(end, animation.time));
      if (!position) continue;
      const point = latLngToScreen(position.lat, position.lng, width, height);
      if (point.x < -7 || point.x > width + 7 || point.y < -7 || point.y > height + 7) continue;
      const marker = document.createElementNS("http://www.w3.org/2000/svg", "g");
      marker.setAttribute("transform", `translate(${point.x} ${point.y})`);
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", "7");
      circle.setAttribute("fill", Core.colorForGroup({ events: [position.event] }, state.colorMode, context));
      marker.append(circle);
      el.animationLayer.append(marker);
      if (!el.animationNames.checked) continue;
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      const name = state.data.individuals.get(track.id)?.name.display || track.id;
      const type = position.event.type;
      label.textContent = (type === "birth" ? "* " : type === "death" ? "† " : "") + name;
      const caption = document.createElementNS("http://www.w3.org/2000/svg", "g");
      if (type === "marriage") {
        for (const cx of [5, 11]) {
          const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          ring.setAttribute("class", "wedding-ring");
          ring.setAttribute("cx", cx);
          ring.setAttribute("r", "4.5");
          caption.append(ring);
        }
        label.setAttribute("x", "20");
      }
      label.setAttribute("y", "4");
      caption.append(label);
      marker.append(caption);
      const key = `${point.x},${point.y}`;
      if (!groups.has(key)) groups.set(key, { point, rows: [] });
      groups.get(key).rows.push({ caption, label, inset: type === "marriage" ? 20 : 0 });
    }

    // Measure every block before changing the SVG layout.
    const blocks = [...groups.values()];
    for (const block of blocks) {
      block.width = Math.max(...block.rows.map(({ label, inset }) => inset + label.getComputedTextLength()));
    }
    const occupied = blocks.map(({ point: { x, y } }) => ({
      left: x - 8, right: x + 8, top: y - 8, bottom: y + 8,
    }));
    for (const { point, rows, width: size } of blocks) {
      const placement = placeAnimationNames(point, rows.length, size, width, height, occupied);
      if (placement) occupied.push(placement.box);
      rows.forEach(({ caption }, index) => {
        if (!placement || index >= placement.count) {
          caption.setAttribute("visibility", "hidden");
          return;
        }
        const { x, y } = placement;
        caption.setAttribute("transform", `translate(${x - point.x} ${y + index * 18 - point.y})`);
      });
    }
  }

  function placeAnimationNames(point, count, size, width, height, occupied) {
    // Keep the block beside its dot, even if only part of the list fits.
    let best = null;
    for (const x of [point.x + 12, point.x - 12 - size]) {
      if (x < 2 || x + size > width - 2) continue;
      const left = x - 2;
      const right = x + size + 2;
      const obstacles = occupied.filter((box) => box.right >= left && box.left <= right)
        .sort((a, b) => a.top - b.top);
      let top = 0;
      for (const obstacle of [...obstacles, { top: height, bottom: height }]) {
        const available = Math.min(count, Math.floor((obstacle.top - top) / 18));
        if (available > 0) {
          const half = available * 9;
          const center = Math.max(top + half, Math.min(point.y, obstacle.top - half));
          const distance = Math.abs(center - point.y);
          if (distance <= half + 12 && (!best || available > best.count ||
              (available === best.count && distance < best.distance))) {
            best = { x, y: center - half + 9, count: available, distance,
              box: { left, right, top: center - half, bottom: center + half } };
          }
        }
        top = Math.max(top, obstacle.bottom);
      }
    }
    return best;
  }

  function selectPlace(place) {
    state.selectedPlace = place;
    renderSidebar();
    renderMap();
  }

  function fitToMarkers() {
    const mapped = state.groups.filter((group) => group.coordinates);
    if (!mapped.length) {
      state.view = { ...DEFAULT_VIEW };
      renderMap();
      return;
    }

    const rect = el.mapViewport.getBoundingClientRect();
    const width = Math.max(320, rect.width);
    const height = Math.max(240, rect.height);
    const lats = mapped.map((group) => Number(group.coordinates.lat));
    const lngs = mapped.map((group) => Number(group.coordinates.lng));
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const centerLat = (minLat + maxLat) / 2;
    const centerLng = (minLng + maxLng) / 2;
    let bestZoom = MIN_ZOOM;

    for (let zoom = 15; zoom >= MIN_ZOOM; zoom -= 0.25) {
      const a = project(maxLat, minLng, zoom);
      const b = project(minLat, maxLng, zoom);
      if (Math.abs(b.x - a.x) <= width - 90 && Math.abs(b.y - a.y) <= height - 90) {
        bestZoom = zoom;
        break;
      }
    }

    state.view = {
      centerLat: clampLat(centerLat),
      centerLng: wrapLng(centerLng),
      zoom: clamp(bestZoom, MIN_ZOOM, 15),
    };
    renderMap();
  }

  function zoomBy(delta) {
    const rect = el.mapViewport.getBoundingClientRect();
    zoomAt(rect.width / 2, rect.height / 2, state.view.zoom + delta);
  }

  function onWheel(event) {
    event.preventDefault();
    const rect = el.mapViewport.getBoundingClientRect();
    const delta = event.deltaY > 0 ? -0.5 : 0.5;
    zoomAt(event.clientX - rect.left, event.clientY - rect.top, state.view.zoom + delta);
  }

  function zoomAt(screenX, screenY, nextZoom) {
    const rect = el.mapViewport.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    const before = screenToLatLng(screenX, screenY, width, height);
    state.view.zoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
    const beforePoint = project(before.lat, before.lng, state.view.zoom);
    const centerPoint = {
      x: beforePoint.x - (screenX - width / 2),
      y: beforePoint.y - (screenY - height / 2),
    };
    const center = unproject(centerPoint.x, centerPoint.y, state.view.zoom);
    state.view.centerLat = center.lat;
    state.view.centerLng = center.lng;
    renderMap();
  }

  function onPointerDown(event) {
    if (event.target.closest(".marker")) return;
    el.mapViewport.setPointerCapture(event.pointerId);
    state.dragging = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      center: project(state.view.centerLat, state.view.centerLng, state.view.zoom),
    };
  }

  function onPointerMove(event) {
    if (!state.dragging || state.dragging.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.dragging.x;
    const dy = event.clientY - state.dragging.y;
    const center = unproject(state.dragging.center.x - dx, state.dragging.center.y - dy, state.view.zoom);
    state.view.centerLat = center.lat;
    state.view.centerLng = center.lng;
    renderMap();
  }

  function onPointerUp(event) {
    if (state.dragging && state.dragging.pointerId === event.pointerId) {
      state.dragging = null;
    }
  }

  function latLngToScreen(lat, lng, width, height) {
    const center = project(state.view.centerLat, state.view.centerLng, state.view.zoom);
    const point = project(lat, lng, state.view.zoom);
    let dx = point.x - center.x;
    const world = TILE_SIZE * Math.pow(2, state.view.zoom);
    if (dx > world / 2) dx -= world;
    if (dx < -world / 2) dx += world;
    return {
      x: width / 2 + dx,
      y: height / 2 + point.y - center.y,
    };
  }

  function screenToLatLng(x, y, width, height) {
    const center = project(state.view.centerLat, state.view.centerLng, state.view.zoom);
    return unproject(center.x + x - width / 2, center.y + y - height / 2, state.view.zoom);
  }

  function screenBounds(width, height) {
    const corners = [
      screenToLatLng(0, 0, width, height),
      screenToLatLng(width, 0, width, height),
      screenToLatLng(width, height, width, height),
      screenToLatLng(0, height, width, height),
    ];
    return {
      minLat: Math.max(-85, Math.min(...corners.map((corner) => corner.lat))),
      maxLat: Math.min(85, Math.max(...corners.map((corner) => corner.lat))),
      minLng: Math.min(...corners.map((corner) => corner.lng)),
      maxLng: Math.max(...corners.map((corner) => corner.lng)),
    };
  }

  function project(lat, lng, zoom) {
    const scale = TILE_SIZE * Math.pow(2, zoom);
    const clampedLat = clampLat(lat);
    const sin = Math.sin((clampedLat * Math.PI) / 180);
    return {
      x: ((wrapLng(lng) + 180) / 360) * scale,
      y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale,
    };
  }

  function unproject(x, y, zoom) {
    const scale = TILE_SIZE * Math.pow(2, zoom);
    const lng = (x / scale) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * y) / scale;
    const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    return {
      lat: clampLat(lat),
      lng: wrapLng(lng),
    };
  }

  function parseLocationImport(text, fileName) {
    const trimmed = text.trim();
    if (!trimmed) return {};
    if (fileName.toLowerCase().endsWith(".json") || trimmed.startsWith("{") || trimmed.startsWith("[")) {
      return normalizeLocationTable(JSON.parse(trimmed));
    }
    return parseLocationCsv(trimmed);
  }

  function normalizeLocationTable(value) {
    const output = {};
    if (Array.isArray(value)) {
      for (const row of value) {
        const place = String(row.place || row.location || row.name || "").trim();
        if (!place) continue;
        const coordinate = coordinateFrom(row);
        if (coordinate) output[place] = coordinate;
      }
      return output;
    }

    for (const [place, coordinateValue] of Object.entries(value || {})) {
      const coordinate = Array.isArray(coordinateValue)
        ? coordinateFrom({ lat: coordinateValue[0], lng: coordinateValue[1] })
        : coordinateFrom(coordinateValue);
      if (place.trim() && coordinate) output[place.trim()] = coordinate;
    }
    return output;
  }

  function parseLocationCsv(text) {
    const rows = text.split(/\r?\n/).map(parseCsvLine).filter((row) => row.length);
    if (!rows.length) return {};
    const header = rows[0].map((cell) => cell.toLowerCase().trim());
    const hasHeader = header.includes("lat") || header.includes("latitude");
    const placeIndex = hasHeader ? firstIndex(header, ["place", "location", "name"]) : 0;
    const latIndex = hasHeader ? firstIndex(header, ["lat", "latitude"]) : 1;
    const lngIndex = hasHeader ? firstIndex(header, ["lng", "lon", "long", "longitude"]) : 2;
    const dataRows = hasHeader ? rows.slice(1) : rows;
    const output = {};

    for (const row of dataRows) {
      const place = String(row[placeIndex] || "").trim();
      const coordinate = coordinateFrom({ lat: row[latIndex], lng: row[lngIndex] });
      if (place && coordinate) output[place] = coordinate;
    }
    return output;
  }

  function parseCsvLine(line) {
    const cells = [];
    let current = "";
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const char = line[i];
      if (char === '"' && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else if (char === '"') {
        quoted = !quoted;
      } else if (char === "," && !quoted) {
        cells.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    cells.push(current.trim());
    return cells;
  }

  function coordinateFrom(value) {
    const source = value || {};
    const lat = Number(source.lat != null ? source.lat : source.latitude);
    let rawLng = source.lng;
    if (rawLng == null) rawLng = source.lon;
    if (rawLng == null) rawLng = source.long;
    if (rawLng == null) rawLng = source.longitude;
    const lng = Number(rawLng);
    if (source.lat == null && source.latitude == null) return null;
    if (rawLng == null || !Number.isFinite(lat) || lat < -90 || lat > 90) return null;
    if (!Number.isFinite(lng) || lng < -180 || lng > 180) return null;
    return { lat, lng };
  }

  function firstIndex(header, names) {
    for (const name of names) {
      const index = header.indexOf(name);
      if (index !== -1) return index;
    }
    return 0;
  }

  function exportLocations() {
    const blob = new Blob([JSON.stringify(state.locations, null, 2) + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "gedver-locations.local.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function loadStoredLocations() {
    try {
      return normalizeLocationTable(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
    } catch {
      return {};
    }
  }

  function saveStoredLocations(locations) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
    } catch {
      showStatus(t("Coordinates are active for this session but could not be saved"));
    }
  }

  function buildMapData(mapData) {
    if (!mapData || !Array.isArray(mapData.regions) || !mapData.regions.length) return null;
    return {
      regions: (mapData.regions || []).map((region) => ({
        name: region.name,
        bbox: region.bbox,
        countries: region.countries || [],
        levels: mapRegionLevels(region),
        labels: region.labels || [],
      })),
    };
  }

  function mapRegionLevels(region) {
    if (Array.isArray(region.levels) && region.levels.length) {
      return region.levels
        .map((level) => ({
          id: level.id || "detail",
          minZoom: Number(level.minZoom) || 4.4,
          countries: level.countries || [],
          provinces: level.provinces || [],
          water: level.water || [],
        }))
        .sort((a, b) => a.minZoom - b.minZoom);
    }

    return [{ id: "legacy", minZoom: 4.4, countries: region.countries || [], provinces: [], water: [] }];
  }

  function gridStepForZoom(zoom) {
    if (zoom < 2) return 60;
    if (zoom < 3) return 30;
    if (zoom < 5) return 10;
    if (zoom < 7) return 5;
    if (zoom < 9) return 1;
    if (zoom < 12) return 0.25;
    return 0.1;
  }

  function formatLat(lat) {
    const suffix = lat < 0 ? "S" : "N";
    return `${Math.abs(lat).toFixed(Math.abs(lat) < 1 ? 1 : 0)}°${suffix}`;
  }

  function formatLng(lng) {
    const suffix = lng < 0 ? "W" : "E";
    return `${Math.abs(lng).toFixed(Math.abs(lng) < 1 ? 1 : 0)}°${suffix}`;
  }

  function clampLat(lat) {
    return clamp(Number(lat), -85.05112878, 85.05112878);
  }

  function wrapLng(lng) {
    const wrapped = ((((Number(lng) + 180) % 360) + 360) % 360) - 180;
    return wrapped === -180 ? 180 : wrapped;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value)));
  }

  function debounce(fn, delay) {
    let timer = 0;
    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn(...args), delay);
    };
  }

  init();
})();
