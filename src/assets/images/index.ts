import users from './files/users.svg';
import userChecked from './files/userChecked.svg';
import userNoCheck from './files/userNoCheck.svg';
import userTodo from './files/userTodo.svg';

const images = {
  users,
  userChecked,
  userNoCheck,
  userTodo
}

export type ImageType = keyof typeof images;

export default images;