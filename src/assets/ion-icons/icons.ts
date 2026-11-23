import { addIcons } from 'ionicons';

import {
  // Navegación
  homeOutline,
  arrowBackOutline,
  arrowForwardOutline,
  menuOutline,
  chevronForwardOutline,
  chevronBackOutline,

  // Búsqueda
  searchOutline,
  closeCircleOutline,
  filterOutline,

  // Biblioteca y contenido
  libraryOutline,
  bookOutline,
  documentTextOutline,
  folderOutline,

  // Usuario
  personOutline,
  peopleOutline,
  personCircleOutline,
  settingsOutline,
  logOutOutline,

  // Estadísticas
  statsChartOutline,
  barChartOutline,
  trophyOutline,
  medalOutline,

  // Quiz
  checkmarkCircleOutline,
  closeCircleOutline as incorrectIcon,
  helpCircleOutline,
  refreshOutline,
  playOutline,
  pauseOutline,
  timeOutline,

  // Información
  informationCircleOutline,
  alertCircleOutline,
  warningOutline,
  notificationsOutline,

  // Dispositivo
  phonePortraitOutline,
  desktopOutline,

  // Otros
  addOutline,
  trashOutline,
  createOutline,
  saveOutline,
  downloadOutline,
  eyeOutline,
  eyeOffOutline
} from 'ionicons/icons';

export function registerAppIcons(): void {
  addIcons({
    'home-outline': homeOutline,
    'arrow-back-outline': arrowBackOutline,
    'arrow-forward-outline': arrowForwardOutline,
    'menu-outline': menuOutline,
    'chevron-forward-outline': chevronForwardOutline,
    'chevron-back-outline': chevronBackOutline,

    'search-outline': searchOutline,
    'close-circle-outline': closeCircleOutline,
    'filter-outline': filterOutline,

    'library-outline': libraryOutline,
    'book-outline': bookOutline,
    'document-text-outline': documentTextOutline,
    'folder-outline': folderOutline,

    'person-outline': personOutline,
    'people-outline': peopleOutline,
    'person-circle-outline': personCircleOutline,
    'settings-outline': settingsOutline,
    'log-out-outline': logOutOutline,

    'stats-chart-outline': statsChartOutline,
    'bar-chart-outline': barChartOutline,
    'trophy-outline': trophyOutline,
    'medal-outline': medalOutline,

    'checkmark-circle-outline': checkmarkCircleOutline,
    'help-circle-outline': helpCircleOutline,
    'refresh-outline': refreshOutline,
    'play-outline': playOutline,
    'pause-outline': pauseOutline,
    'time-outline': timeOutline,

    'information-circle-outline': informationCircleOutline,
    'alert-circle-outline': alertCircleOutline,
    'warning-outline': warningOutline,
    'notifications-outline': notificationsOutline,

    'phone-portrait-outline': phonePortraitOutline,
    'desktop-outline': desktopOutline,

    'add-outline': addOutline,
    'trash-outline': trashOutline,
    'create-outline': createOutline,
    'save-outline': saveOutline,
    'download-outline': downloadOutline,
    'eye-outline': eyeOutline,
    'eye-off-outline': eyeOffOutline
  });
}