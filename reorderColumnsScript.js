let groundsItems = {};

function dragstart_handler(ev) {
  //
  ev.dataTransfer.setData("application/my-app", ev.target.id);
  ev.dataTransfer.effectAllowed = "move";
}


function dragover_handler(ev) {
  //
  ev.preventDefault();
  ev.dataTransfer.dropEffect = "move";
}


function replaceLeftToRight(fromGroundIndex, toGroundIndex, groundsKeysArray, newGroundsItems) {
  //
  for (let i = fromGroundIndex; i < toGroundIndex; i++) {
    let ground1 = document.getElementById(groundsKeysArray[i]);
    let item1 = document.getElementById(groundsItems[groundsKeysArray[i]]);
    let item2 = document.getElementById(groundsItems[groundsKeysArray[i+1]]);

    console.log(groundsKeysArray[i], groundsItems[groundsKeysArray[i]], groundsItems[groundsKeysArray[i+1]]);
    console.log(ground1, item1, item2)


    if (i == fromGroundIndex) { fromItem = ground1.replaceChild(item2, item1); } 
    else { ground1.appendChild(item2); }
    newGroundsItems[groundsKeysArray[i]] = groundsItems[groundsKeysArray[i+1]];
  }
  return fromItem;
  }


function replaceRightToLeft(fromGroundIndex, toGroundIndex, groundsKeysArray, newGroundsItems) {
  //
  for (let i = fromGroundIndex; i > toGroundIndex; i--) {
    let ground1 = document.getElementById(groundsKeysArray[i]);
    let item1 = document.getElementById(groundsItems[groundsKeysArray[i]]);
    let item2 = document.getElementById(groundsItems[groundsKeysArray[i-1]]);
    if (i == fromGroundIndex) { fromItem = ground1.replaceChild(item2, item1); } 
    else { ground1.appendChild(item2); }
    newGroundsItems[groundsKeysArray[i]] = groundsItems[groundsKeysArray[i-1]];
  }
  return fromItem;
}


function detectRealGoundElement(el) {
  // находит родительский элемент с id th_ (или сам этот элемент th если попадание на него) и определяет его child с id=thItem
  while ( el && !el.id.startsWith('th_') ) { el = el.parentNode; }
  let elemChildren = el.children;
  let childIndex = Object.keys(elemChildren).find(el => elemChildren[el].id.startsWith('thItem_') );
  return elemChildren[childIndex];
}


function drop_handler(ev) {
  //
  ev.preventDefault();
  const itemId = ev.dataTransfer.getData("application/my-app");
  let realGroundEl = detectRealGoundElement(ev.target)

  let fromGroundId = Object.keys(groundsItems).find(key => groundsItems[key] === itemId);
  // let toGroundId = Object.keys(groundsItems).find(key => groundsItems[key] === ev.target.id);
  let toGroundId = Object.keys(groundsItems).find(key => groundsItems[key] === realGroundEl.id);
  
  let fromGroundIndex = Object.keys(groundsItems).indexOf(fromGroundId);
  let toGroundIndex = Object.keys(groundsItems).indexOf(toGroundId);

  const groundsKeysArray = Object.keys(groundsItems);
  const newGroundsItems = structuredClone(groundsItems);

  if ( fromGroundIndex < toGroundIndex ) {
    fromItem = replaceLeftToRight(fromGroundIndex, toGroundIndex, groundsKeysArray, newGroundsItems);
  } else if ( fromGroundIndex > toGroundIndex ) {
    fromItem = replaceRightToLeft(fromGroundIndex, toGroundIndex, groundsKeysArray, newGroundsItems);
  }
    
  let ground1 = document.getElementById(toGroundId);
  ground1.appendChild(fromItem);
  newGroundsItems[toGroundId] = groundsItems[fromGroundId];

  groundsItems = structuredClone(newGroundsItems);
  
}

