//product categories used in filters and admin form
export const CATEGORIES = ['Makeup', 'Skin Care', 'Hair Care', 'Perfume'];

//price format used on all pages
export function formatPrice(value) {
  return '₺' + Number(value).toFixed(2);
}

export function formatDate(value) {
  return new Date(value).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

//readable messages for firebase auth errors
export function getFirebaseMessage(code) {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email or password is wrong';
    case 'auth/email-already-in-use':
      return 'This email is already registered';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters';
    case 'auth/invalid-email':
      return 'Please enter a valid email';
    default:
      return 'Something went wrong, please try again';
  }
}