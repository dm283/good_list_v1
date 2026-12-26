// данные initialData поступают сюда из модуля data.js (импортируются как скрипт в корневом файле list01.html)

// const DOUBLE_ARROW = '&#8645;';
const UP_ARROW = '<img src="assets/arrow_up_white.png" width="15" height="15" draggable=false>';
const UP_ARROW_BLUE = '<img src="assets/arrow_up_blue.png" width="15" height="15" draggable=false>';
const DOWN_ARROW = '<img src="assets/arrow_down_white.png" width="15" height="15" draggable=false>';
const DOWN_ARROW_BLUE = '<img src="assets/arrow_down_blue.png" width="15" height="15" draggable=false>';
const SORT_ICON = '<img src="assets/sort_icon_white.png" width="15" height="15" draggable=false>'
const FILTER_ICON = '<img src="assets/filter_alt_white.png" width="15" height="15" draggable=false>';


let isShowFilterInput = {};                                     // показывать ли поле ввода значения фильтра для столбца таблицы    ключи: поля таблицы, значения: true/false
const HTMLSortIconDict = {};                                    // querySelectors для иконок сортировки полей таблицы (ключи - поля таблицы)
const HTMLFilterIconDict = {};                                  // querySelectors для иконок фильтрации полей таблицы (ключи - поля таблицы)
const HTMLFilterInputDict = {};                                 // querySelectors для inputs значений фильтров полей таблицы (ключи - поля таблицы)
const filtersDict = {};                                         // набор фильтров списка  ключи: поля таблицы, значение: введенная строка в input
const sortedByDict = {}                                         // параметры сортировки  field: поле таблицы, direction: asc/desc 
// const initialDataFields = Object.keys(initialData[0]);          // массив названий всех полей таблицы
const fieldsRenderInfoDict = Object.fromEntries( initialDataFields.map((value) => [value, true]) ); // ключи: поля таблицы, значения: true/false - отображение/скрытие столбцов

let elemsPerPage = 10;                                         // кол-во строк на странице
let currentPage = 1;                                            // текущая страница (первая = 1)
let paginationAction = '';                                      // действие пагинации (first/prev/next/last)

const HTMLsingleListSelector = document.getElementById('singleListSelector');
HTMLsingleListSelector.addEventListener("click", (event) => { 
  elemsPerPage = initialData.length;
  currentPage = 1;
  HTMLInputCntElemsPerPage.value = initialData.length;
  createTableBody('listTable', data = initialData.slice());
});

const HTMLInputCntElemsPerPage = document.getElementById('inputCntElemsPerPage');                 // поле ввода кол-ва элементов на страницу
HTMLInputCntElemsPerPage.style = `width: ${ String(initialData.length).length }rem`;
HTMLInputCntElemsPerPage.value = elemsPerPage;
HTMLInputCntElemsPerPage.addEventListener("keydown", (event) => { 
  if (event.key === 'Enter') { 
    if (+HTMLInputCntElemsPerPage.value && +HTMLInputCntElemsPerPage.value > 0  && +HTMLInputCntElemsPerPage.value <= initialData.length) {
      elemsPerPage = HTMLInputCntElemsPerPage.value;
      createTableBody('listTable', data = initialData.slice());
    } else {
      HTMLInputCntElemsPerPage.value = elemsPerPage;
    }
  }
});

const HTMLPaginationText = document.getElementById('paginationText');                 // блок пагинации
const HTMLPaginationBtnFirst = document.getElementById('paginationBtnFirst');         // блок пагинации
const HTMLPaginationBtnPrev = document.getElementById('paginationBtnPrev');           // блок пагинации
const HTMLPaginationBtnNext = document.getElementById('paginationBtnNext');           // блок пагинации
const HTMLPaginationBtnLast = document.getElementById('paginationBtnLast');           // блок пагинации
HTMLPaginationBtnFirst.addEventListener('click', () => clickPaginationgBtn('first'));
HTMLPaginationBtnPrev.addEventListener('click', () => clickPaginationgBtn('prev'));
HTMLPaginationBtnNext.addEventListener('click', () => clickPaginationgBtn('next'));
HTMLPaginationBtnLast.addEventListener('click', () => clickPaginationgBtn('last'));


const HTMLremoveAllFiltersLabel = document.getElementById('removeAllFilters'); 
const HTMLremoveAllFilters = document.getElementById('removeAllfiltersLabelXIcon');     // кнопка Снять все модификации таблицы
HTMLremoveAllFilters.addEventListener('click', () => removeAllFilters());

const filterLabel = {};
const HTMLfiltersLabels = document.getElementById('filtersLabels');

const HTMLsortingOptionsArea = document.getElementById('sortingOptionsArea');
HTMLsortingOptionsArea.addEventListener("keydown", (event) => { if (event.key === 'Escape') { showSortingOptionsArea(); } });
let isShowSortingOptionsArea;
const HTMLsortingOptionDict = {};
const HTMLsortingOptionArrowsDict = {};
const HTMLbtnShowSortingOptions = document.getElementById('btnShowSortingOptions');
let isBlockedshowSortingOptionsArea = false;
HTMLbtnShowSortingOptions.addEventListener('click', () => showSortingOptionsArea(isBlockedshowSortingOptionsArea));

const HTMLsort = document.getElementById('sortLabel');
HTMLsort.innerText = 'Сортировка';

const HTMLfiltersOptionsArea = document.getElementById('filtersOptionsArea');
HTMLfiltersOptionsArea.addEventListener("keydown", (event) => { if (['Escape', 'Enter'].includes(event.key)) { showFiltersOptionsArea(); } });
let isShowFiltersOptionsArea;
const HTMLfiltersOptionDict = {};
const HTMLfiltersOptionInputDict = {};
const HTMLbtnShowFiltersOptions = document.getElementById('btnShowFiltersOptions');
HTMLbtnShowFiltersOptions.addEventListener('click', () => showFiltersOptionsArea());


const HTMLcolumnsOptionsArea = document.getElementById('columnsOptionsArea');
HTMLcolumnsOptionsArea.addEventListener("keydown", (event) => { if (event.key === 'Escape') { showColumnsOptionsArea(); } });
let isShowColumnsOptionsArea;
const HTMLcolumnsOptionDict = {};
const HTMLcolumnsOptionCheckboxDict = {};
const HTMLbtnShowColumnsOptions = document.getElementById('btnShowColumnsOptions');
HTMLbtnShowColumnsOptions.addEventListener('click', () => showColumnsOptionsArea());


createSortingOptions('listTable');
createFiltersOptions('listTable');
createColumnsOptions('listTable');

createTableHead('listTable', data = initialData.slice());
createTableBody('listTable', data = initialData.slice());


function clickPaginationgBtn(action) {
  //
  paginationAction = action;
  createTableBody('listTable', data = initialData.slice());
}


function paginationApply(dataLength) {
  //
  let cntPages = Math.ceil(dataLength / elemsPerPage);
  
  switch(paginationAction) {
    case 'first':
      currentPage = 1; break;
    case 'prev':
      (currentPage > 1) ? (currentPage -= 1) : 0 ; break;
    case 'next':
      (currentPage < cntPages) ? (currentPage += 1) : 0 ; break;
    case 'last':
      currentPage = cntPages; break;
  }

  HTMLPaginationText.innerHTML = `${(currentPage-1)*elemsPerPage+1}-` +
    `${ currentPage*elemsPerPage < dataLength ? currentPage*elemsPerPage : dataLength } из ${dataLength}`;
  paginationAction = '';

}


function removeSorting(alsoRemoveDict=true) {
  //
  HTMLsortingOptionArrowsDict[ sortedByDict.field ].innerHTML = '';
  HTMLsortingOptionArrowsDict[ sortedByDict.field ].style = 'background-color: none;'
  HTMLsortingOptionDict[ sortedByDict.field ].style = 'border: 1px solid white;'
  HTMLSortIconDict[ sortedByDict.field ].innerHTML = SORT_ICON;
  HTMLSortIconDict[ sortedByDict.field ].style = 'background-color: #D8BFD8;'
  if (alsoRemoveDict) { Object.keys(sortedByDict).forEach(key => { delete sortedByDict[key]; }); }
  HTMLsort.replaceChildren(); HTMLsort.innerText = 'Сортировка';
}


function removeFilter(field) {
  //
  HTMLfiltersOptionInputDict[field].value = '';
  HTMLFilterIconDict[field].style = 'background-color: #AFEEEE;'
  hideFilterInput(field);
  HTMLFilterInputDict[field].value = '';
	delete filtersDict[field];
  let existingFilterLabel = document.getElementById(`filterLabel_${field}`); existingFilterLabel?.remove();
  if (Object.keys(filtersDict).length == 0) HTMLremoveAllFiltersLabel.style = 'display: none;';
}


function removeAllFilters() {
  // снимает все фильтры
  if (Object.keys(filtersDict).length == 0) { return };
  for (field of Object.keys(filtersDict)) { removeFilter(field); }
  currentPage = 1; // при новой фильтрации/сортировке отображается 1я страница массива данных
  createTableBody('listTable', data = initialData.slice());
}


function removeTableBody(tableId) {
  // удаляет тело таблицы если оно существует
  const tbody = document.getElementById(`${tableId}_body`);
  tbody?.remove(); 
}


function removeTableHead(tableId) {
  // удаляет шапку таблицы если она существует
  const thead = document.getElementById(`${tableId}_head`);
  thead?.remove(); 
}


function showFilterInput(field) {
  // показывает input фильтра
  isShowFilterInput[field] = true;
  HTMLFilterInputDict[field].style = 'display: block;';
  HTMLFilterInputDict[field].focus();
}

function hideFilterInput(field) {
  // скрывает input фильтра
  isShowFilterInput[field] = false;
  HTMLFilterInputDict[field].style = 'display: none;';
  // HTMLFilterInputDict[field].focus(); как добавить расфокусировку?
}

function showHandlingFilterInput(field) {
  // выбирает действие для filter input div
  isShowFilterInput[field] ? hideFilterInput(field) : showFilterInput(field);
}


function createFilterLabel(field, inputedValue) {
  //
  HTMLremoveAllFiltersLabel.style = 'display: block;';

  let existingFilterLabel = document.getElementById(`filterLabel_${field}`);
  existingFilterLabel?.remove(); 

  filterLabel[field] = document.createElement('div');
  filterLabel[field].id = `filterLabel_${field}`;
  filterLabel[field].classList.add('filterLabel');
  filterLabel[field].innerHTML = `<span id='filterLabelXIcon_${field}' class='filterLabelXIcon'>&#x2715;</span>` + 
    `${field}: ${inputedValue}`
  HTMLfiltersLabels.appendChild(filterLabel[field])
  const HTMLfilterLabelXIcon = document.getElementById(`filterLabelXIcon_${field}`);
  HTMLfilterLabelXIcon.addEventListener('click', () => {
    removeFilter(field); currentPage = 1; createTableBody('listTable', data = initialData.slice());
  });
}



function addFilter(event, tableId, field) {
  // добавляет фильтр в filtersDict (из введенной строки в input)
  let inputedValue = event.target.value;
  if (inputedValue==='') { 
    delete filtersDict[field]; 
    document.getElementById(`filterLabel_${field}`)?.remove();
    HTMLremoveAllFiltersLabel.style = 'display: none;';
  } else { 
    filtersDict[field] = inputedValue;
    createFilterLabel(field, inputedValue); 
  }
  HTMLfiltersOptionInputDict[field].value = inputedValue;
  HTMLFilterInputDict[field].value = inputedValue;
  HTMLFilterIconDict[field].style = inputedValue == '' ? 'background-color: #AFEEEE;' :'background-color: red;'
  currentPage = 1; // при новой фильтрации отображается 1я страница массива данных

  createTableBody('listTable', data = initialData.slice());
}


function createSortingLabel() {
  //    
  let title = document.createElement('div');
  title.classList.add('sortLabelName');
  title.innerText = sortedByDict['field'];
  let direction = document.createElement('div');
  direction.classList.add('sortLabelArrow');
  direction.innerHTML = sortedByDict['direction'] == 'asc' ? UP_ARROW_BLUE : DOWN_ARROW_BLUE;
  direction.addEventListener('mouseenter', () => { 
    direction.innerHTML = sortedByDict['direction'] == 'asc' ? UP_ARROW : DOWN_ARROW;
  });
  direction.addEventListener('mouseleave', () => { 
    direction.innerHTML = sortedByDict['direction'] == 'asc' ? UP_ARROW_BLUE : DOWN_ARROW_BLUE;
  });
  direction.addEventListener('click', () => { isBlockedshowSortingOptionsArea = true; addSorting('listTable', sortedByDict['field']); });
  let xIcon = document.createElement('div');
  xIcon.id = 'sortLabelXIcon';
  xIcon.classList.add('sortXIcon');
  xIcon.innerHTML = '&#x2715;';
  xIcon.addEventListener('click', () => { 
    removeSorting(); 
    if (!isShowSortingOptionsArea) isBlockedshowSortingOptionsArea = true;
    currentPage = 1; createTableBody('listTable', data = initialData.slice());});

  HTMLsort.innerText = '';
  HTMLsort.append(title, direction, xIcon);
}


function addSorting(tableId, key, withRemoveSorting=false) {
  // создаёт/изменяет сортировку (sortedByDict)  сортировка только по одному полю!
  if (sortedByDict['direction'] && sortedByDict['direction'] == 'asc' && key == sortedByDict['field']) {
    sortedByDict['direction'] = 'desc';
  } else if (withRemoveSorting && sortedByDict['direction'] && sortedByDict['direction'] == 'desc' && key == sortedByDict['field']) {
    // next after "desc" table data state became initial
    removeSorting();
    currentPage = 1; // при новой сортировке отображается 1я страница массива данных
    createTableBody('listTable', data = initialData.slice());
    return;
  } else {
    sortedByDict['direction'] = 'asc';
  }
  
  if (sortedByDict['field']) {
    removeSorting(alsoRemoveDict=false);  // здесь не нужно удалять сам sortedByDict, т.к. в нем содержиться direction для соритровки
  }

  sortedByDict['field'] = key;
  setTheadSortIconStyle();

  HTMLsortingOptionArrowsDict[key].innerHTML = sortedByDict['direction'] == 'asc' ? UP_ARROW : DOWN_ARROW;
  HTMLsortingOptionArrowsDict[key].style = 'background-color: #F08080;'
  HTMLsortingOptionDict[key].style = 'border: 1px solid #F08080;'

  //
  createSortingLabel();

  currentPage = 1; // при новой сортировке отображается 1я страница массива данных
  // removeTableBody(tableId);
  createTableBody('listTable', data = initialData.slice());
}


function sortData(data, sortField, sortDirection) {
  // сортирует список initailData
  if (sortDirection == 'desc') {
    data.sort( (a, b) => a[sortField] < b[sortField] ? 1 : -1 );
  } else if (sortDirection == 'asc') {
    data.sort( (a, b) => a[sortField] > b[sortField] ? 1 : -1 );
  }
}


function filterData(data) {
  // фильтрует список initailData по каждому фильтру из filtersDict
    for (field in filtersDict) {
      let filteredData = [];
      if (typeof data[0][field] == 'string') {
        filteredData = data.filter(item => item[field].toLowerCase().includes(filtersDict[field].toLowerCase()))
      } else if (typeof data[0][field] == 'number') {
        filteredData = data.filter(item => item[field] == Number(filtersDict[field]))
      } else {
        filteredData = data.filter(item => String(item[field]).toLowerCase().includes(String(filtersDict[field]).toLowerCase()))
      }
      data.forEach((item, index, arr) => { arr[index] = filteredData[index]; });
      data.length = filteredData.length;
    }
}


function createTableBody(tableId, data) {
  // создает тело таблицы tbody
  // сюда поступает КОПИЯ первичных данных (initialData.slice()) и здесь она преобразуется и отрисовывается в DOM
  
  removeTableBody(tableId);  // удаление текущего тела таблицы если оно существует

  const table = document.getElementById(tableId);

  const tbody = document.createElement('tbody');
  tbody.id = `${tableId}_body`

  // apply filters if exists
  if (Object.keys(filtersDict).length > 0) {
    filterData(data=data);
  }

  // apply sorting if exists
  if (sortedByDict['field']) {
    sortData(data=data, sortField=sortedByDict['field'], sortDirection=sortedByDict['direction'])
  }

  // apply pagination
  paginationApply(data.length);
  let dataForRender = data.slice( (currentPage-1)*elemsPerPage, currentPage*elemsPerPage );

  // render list table
  for (const [index, elem] of dataForRender.entries()) {
    const tr = document.createElement('tr');

    // for (const [k, v] of Object.entries(elem)) {

    //   if (fieldsRenderInfoDict[k] == false) { continue };

    //   const td = document.createElement('td');
    //   td.innerHTML = v;
    //   tr.appendChild(td);  
    // }

    for (const field of initialDataFields) {
      const td = document.createElement('td');
      td.innerHTML = elem[field];
      if (fieldsRenderInfoDict[field] == false) { td.style = 'display: none;' };
      tr.appendChild(td);  
    }

    tr.id = `tableRow_${index}`;
    tr.addEventListener('click', () => { console.log(elem) });
    tbody.appendChild(tr);
  }

  table.appendChild(tbody); 
}


function setTheadSortIconStyle() {
  // устанавливает стиль иконки сортировки в шапке таблицы (после перемещения столбцов нужно)
  HTMLSortIconDict[sortedByDict.field].innerHTML = sortedByDict['direction'] == 'asc' ? UP_ARROW : DOWN_ARROW;
  HTMLSortIconDict[sortedByDict.field].style = 'background-color: red;'
}


function setTheadFiltersIconsStyle() {
  // устанавливает стили иконок фильтров в шапке таблицы (после перемещения столбцов нужно)
  for (let field in filtersDict) { HTMLFilterIconDict[field].style = 'background-color: red;'; }
}


function drop_handler_app(ev) {
  // обработчик перетаскивания столбца
  drop_handler(ev);
  createTableHead('listTable', data = initialData.slice());
  if (sortedByDict['field']) { setTheadSortIconStyle() };
  setTheadFiltersIconsStyle();
  createTableBody('listTable', data = initialData.slice());
  createColumnsOptions('listTable');
}



function createTableHead(tableId, data) {
  // создаёт шапку thead таблицы
  removeTableHead(tableId);  // удаление текущей шапки таблицы если она существует

  const table = document.getElementById(tableId);

  // create thead
  const thead = document.createElement('thead');
  thead.id = `${tableId}_head`
  const tr = document.createElement('tr');
  // for (const k in data[0]) {
  for (const k of initialDataFields) {

    // if (fieldsRenderInfoDict[k] == false) { continue };

    const th = document.createElement('th');
    th.innerHTML = (
      `<div id="thItem_${k}" class="thCell">` + 
        `<div id="sortIcon_${k}" class="thCellArrow">${SORT_ICON}</div>` +
        `<div id="filterIcon_${k}" class="thCellFilter">${FILTER_ICON}</div>` +
        `<div class>
          <input class="filterInput" type="text" id="filterInput_${k}" name="filterInput_${k}" placeholder="введите значение ${k}..">
        </div>` +
        `<div class='thCellFieldName'>${k}</div>` + 
        // '<span class="resizer"></span>' + 
      '</div>' +
      '<span class="resizer"></span>'
    );
    
    if (fieldsRenderInfoDict[k] == false) { th.style = 'display: none;' };
    th.id = `th_${k}`;
    th.ondrop = drop_handler_app;
    th.ondragover = dragover_handler;

    // add icons

    
    tr.appendChild(th);
  }
  thead.appendChild(tr);
  table.appendChild(thead);

  for (const field of initialDataFields) {

    if (fieldsRenderInfoDict[field] == false) { continue };

    el = document.querySelector(`#thItem_${field}`);
    el.draggable = true;
    el.ondragstart = dragstart_handler;
    // groundsItems["th_" + field] = el.id;

    HTMLSortIconDict[field] = document.querySelector(`#sortIcon_${field}`);
    HTMLSortIconDict[field].addEventListener("click", () => { addSorting(tableId, field, withRemoveSorting=true); });
    HTMLFilterInputDict[field] = document.querySelector(`#filterInput_${field}`);
    HTMLFilterInputDict[field].addEventListener("input", (event) => { addFilter(event, tableId, field); });
    HTMLFilterInputDict[field].addEventListener("keydown", (event) => { 
      if (['Enter', 'Escape'].includes(event.key)) { 
        isShowFilterInput[field] = false; HTMLFilterInputDict[field].style = 'display: none;' 
      } 
    });
    HTMLFilterIconDict[field] = document.querySelector(`#filterIcon_${field}`);
    HTMLFilterIconDict[field].addEventListener("click", () => { showHandlingFilterInput(field); });
  }
}


function createSortingOptions (tableId) {
  //
  for (const field of initialDataFields) {
    HTMLsortingOptionDict[field] = document.createElement('div');
    HTMLsortingOptionDict[field].id = `sortingOption_${field}`
    HTMLsortingOptionDict[field].classList.add('sortingOption');
    let childTitle = document.createElement('div');
    childTitle.classList.add('sortingOptionTitle');
    childTitle.innerText = field;
    HTMLsortingOptionArrowsDict[field] = document.createElement('div');
    HTMLsortingOptionArrowsDict[field].classList.add('sortingOptionArrow');
    HTMLsortingOptionArrowsDict[field].id = `sortingOptionArrow_${field}`

    HTMLsortingOptionDict[field].addEventListener('click', () => { addSorting(tableId, field); });

    HTMLsortingOptionDict[field].append(childTitle, HTMLsortingOptionArrowsDict[field]);
    HTMLsortingOptionsArea.appendChild(HTMLsortingOptionDict[field]);
  }
}


function showSortingOptionsArea() {
  //
  if (isBlockedshowSortingOptionsArea) { isBlockedshowSortingOptionsArea = false; return } ;

  if (isShowSortingOptionsArea) {
    HTMLsortingOptionsArea.style = 'display: none;'; 
    isShowSortingOptionsArea = false;
  } else {
    HTMLsortingOptionsArea.style = 'display: block;';
    isShowSortingOptionsArea = true;
  }
}


function createFiltersOptions (tableId) {
  //
  for (const field of initialDataFields) {
    HTMLfiltersOptionDict[field] = document.createElement('div');
    HTMLfiltersOptionDict[field].id = `filtersOption_${field}`
    HTMLfiltersOptionDict[field].classList.add('filtersOption');
    let childTitle = document.createElement('div');
    childTitle.classList.add('filtersOptionTitle');
    childTitle.innerText = field;

    HTMLfiltersOptionInputDict[field] = document.createElement('input');
    HTMLfiltersOptionInputDict[field].id = `filterOptionInput_${field}`
    HTMLfiltersOptionInputDict[field].name = `filterOptionInput_${field}`
    HTMLfiltersOptionInputDict[field].addEventListener("input", (event) => { addFilter(event, tableId, field); });

    HTMLfiltersOptionDict[field].append(childTitle, HTMLfiltersOptionInputDict[field]);
    HTMLfiltersOptionsArea.appendChild(HTMLfiltersOptionDict[field]);
  }
}


function showFiltersOptionsArea() {
  //
  if (isShowFiltersOptionsArea) {
    HTMLfiltersOptionsArea.style = 'display: none;'; 
    isShowFiltersOptionsArea = false;
  } else {
    HTMLfiltersOptionsArea.style = 'display: block;';
    isShowFiltersOptionsArea = true;
  }
}


function columnsOrdering (event, tableId, field) {
  //
  fieldsRenderInfoDict[field] = event.target.checked;
  createTableHead('listTable', data = initialData.slice());
  if (sortedByDict['field']) { setTheadSortIconStyle() };
  setTheadFiltersIconsStyle();
  createTableBody('listTable', data = initialData.slice());
}


function createColumnsOptions(tableId) {
  //
  if (HTMLcolumnsOptionsArea.childElementCount > 0) {
    console.log('Has child elements');
    HTMLcolumnsOptionsArea.replaceChildren();
  }

  for (const field of initialDataFields) {
    HTMLcolumnsOptionDict[field] = document.createElement('div');
    HTMLcolumnsOptionDict[field].id = `columnsOption_${field}`
    HTMLcolumnsOptionDict[field].classList.add('columnsOption');

    let childTitle = document.createElement('div');
    childTitle.classList.add('columnsOptionTitle');
    childTitle.innerText = field;

    HTMLcolumnsOptionCheckboxDict[field] = document.createElement('input');
    HTMLcolumnsOptionCheckboxDict[field].type = 'checkbox';
    HTMLcolumnsOptionCheckboxDict[field].id = `columnOptionCheckbox_${field}`
    HTMLcolumnsOptionCheckboxDict[field].name = `columnOptionCheckbox_${field}`
    HTMLcolumnsOptionCheckboxDict[field].checked = fieldsRenderInfoDict[field];
    HTMLcolumnsOptionCheckboxDict[field].addEventListener("input", (event) => { columnsOrdering(event, tableId, field); });

    HTMLcolumnsOptionDict[field].append(HTMLcolumnsOptionCheckboxDict[field], childTitle);
    HTMLcolumnsOptionsArea.appendChild(HTMLcolumnsOptionDict[field]);
  }
}


function showColumnsOptionsArea() {
  //
  if (isShowColumnsOptionsArea) {
    HTMLcolumnsOptionsArea.style = 'display: none;'; 
    isShowColumnsOptionsArea = false;
  } else {
    HTMLcolumnsOptionsArea.style = 'display: block;';
    isShowColumnsOptionsArea = true;
  }
}
