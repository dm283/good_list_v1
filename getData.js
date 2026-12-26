function getData() {
  //
  let data = [
    {id: 1, name: 'Джон', role: 'admin', isActive: true,},
    {id: 2, name: 'Юлия', role: 'designer', isActive: true,},
    {id: 3, name: 'Сергей', role: 'coder', isActive: true,},
    {id: 4, name: 'Ольга', role: 'coder', isActive: true,},
    {id: 5, name: 'Роман', role: 'analyst', isActive: false,},
    {id: 6, name: 'Светлана', role: 'designer', isActive: true,},
    {id: 7, name: 'Сергей', role: 'admin', isActive: true,},
    {id: 8, name: 'Ольга', role: 'analyst', isActive: true,},
    {id: 9, name: 'Андрей', role: 'coder', isActive: true,},
    {id: 10, name: 'Жанна', role: 'coder', isActive: false,},
  ]

  return data;
}


const initialData = getData();
const initialDataFields = Object.keys(initialData[0]);          // массив названий всех полей таблицы
// const initialDataFields = ['role', 'id', 'name', 'isActive',];
