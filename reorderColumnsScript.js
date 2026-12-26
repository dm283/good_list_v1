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


function detectDropTh(el) {
  // находит родительский элемент с id th_ (или сам этот элемент th если попадание на него)
  while ( el && !el.id.startsWith('th_') ) { el = el.parentNode; }
  return el.id;
}


function moveElement(arr, fromIndex, toIndex) {
  const element = arr.splice(fromIndex, 1)[0]; // Remove element
  arr.splice(toIndex, 0, element);             // Insert at new position
  return arr;
}


function drop_handler(ev) {
  //
  ev.preventDefault();
  const itemId = ev.dataTransfer.getData("application/my-app");  // id of thItem_${field}
  const dropThId = detectDropTh(ev.target)  // id of th_${field}

  const fromFieldName = itemId.split('_')[1];
  const toFieldName = dropThId.split('_')[1];

  const fromIndex = initialDataFields.indexOf(fromFieldName);
  const toIndex = initialDataFields.indexOf(toFieldName);

  moveElement(initialDataFields, fromIndex, toIndex);  
}
