export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Field Demo' | 'Crop Stand' | 'Harvest & Pods';
  width: number;
  height: number;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'field-25', src: './assets/gallery/bajrang-seeds-fields-25.jpeg', alt: 'Bajrang Seeds field demonstration photo 25', title: 'Field Performance View #25', category: 'Field Demo', width: 480, height: 640 },
  { id: 'field-22', src: './assets/gallery/bajrang-seeds-fields-22.jpeg', alt: 'Bajrang Seeds crop stand photo 22', title: 'Crop Stand Inspection #22', category: 'Crop Stand', width: 432, height: 576 },
  { id: 'field-21', src: './assets/gallery/bajrang-seeds-fields-21.jpeg', alt: 'Bajrang Seeds crop stand photo 21', title: 'Dense Crop Canopy #21', category: 'Crop Stand', width: 432, height: 576 },
  { id: 'field-23', src: './assets/gallery/bajrang-seeds-fields-23.jpeg', alt: 'Bajrang Seeds field demonstration photo 23', title: 'Farmer Field Visit #23', category: 'Field Demo', width: 640, height: 480 },
  { id: 'field-18', src: './assets/gallery/bajrang-seeds-fields-18.jpeg', alt: 'Bajrang Seeds harvest and pod inspection photo 18', title: 'Pod & Grain Fill #18', category: 'Harvest & Pods', width: 640, height: 480 },
  { id: 'field-15', src: './assets/gallery/bajrang-seeds-fields-15.jpeg', alt: 'Bajrang Seeds field demonstration photo 15', title: 'Flowering Field Stand #15', category: 'Crop Stand', width: 640, height: 480 },
  { id: 'field-20', src: './assets/gallery/bajrang-seeds-fields-20.jpeg', alt: 'Bajrang Seeds crop close-up photo 20', title: 'Uniform Plant Height #20', category: 'Crop Stand', width: 432, height: 576 },
  { id: 'field-19', src: './assets/gallery/bajrang-seeds-fields-19.jpeg', alt: 'Bajrang Seeds harvest check photo 19', title: 'Maturity Stage Check #19', category: 'Harvest & Pods', width: 432, height: 576 },
  { id: 'field-17', src: './assets/gallery/bajrang-seeds-fields-17.jpeg', alt: 'Bajrang Seeds pod bearing photo 17', title: 'Branch & Pod Density #17', category: 'Harvest & Pods', width: 432, height: 576 },
  { id: 'field-16', src: './assets/gallery/bajrang-seeds-fields-16.jpeg', alt: 'Bajrang Seeds farmer trial photo 16', title: 'Farmer Plot Demo #16', category: 'Field Demo', width: 640, height: 480 },
  { id: 'field-14', src: './assets/gallery/bajrang-seeds-fields-14.jpeg', alt: 'Volkar-771 mustard pack showcased in field', title: 'Volkar-771 Field Demo #14', category: 'Field Demo', width: 640, height: 480 },
  { id: 'field-13', src: './assets/gallery/bajrang-seeds-fields-13.jpeg', alt: 'Bajrang Seeds uniform crop field photo 13', title: 'Uniform Field Stand #13', category: 'Crop Stand', width: 640, height: 480 },
  { id: 'field-24', src: './assets/gallery/bajrang-seeds-fields-24.jpeg', alt: 'Bajrang Seeds field day photo 24', title: 'Regional Field Trial #24', category: 'Field Demo', width: 640, height: 480 },
  { id: 'field-12', src: './assets/gallery/bajrang-seeds-fields-12.jpeg', alt: 'Bajrang Seeds crop plot photo 12', title: 'Trial Plot Growth #12', category: 'Crop Stand', width: 640, height: 480 },
  { id: 'field-11', src: './assets/gallery/bajrang-seeds-fields-11.jpeg', alt: 'Bajrang Seeds harvest stage photo 11', title: 'Harvest-Ready Stand #11', category: 'Harvest & Pods', width: 640, height: 480 },
  { id: 'field-10', src: './assets/gallery/bajrang-seeds-fields-10.jpeg', alt: 'Bajrang Seeds irrigated field photo 10', title: 'Irrigated Field View #10', category: 'Crop Stand', width: 640, height: 480 },
  { id: 'field-6', src: './assets/gallery/bajrang-seeds-fields-6.jpeg', alt: 'Bajrang Seeds farmer demonstration photo 6', title: 'Grower Field Inspection #6', category: 'Field Demo', width: 640, height: 480 },
  { id: 'field-2', src: './assets/gallery/bajrang-seeds-fields-2.jpeg', alt: 'Bajrang Seeds field crop photo 2', title: 'Open Field Trial #2', category: 'Field Demo', width: 640, height: 480 },
  { id: 'field-9', src: './assets/gallery/bajrang-seeds-fields-9.jpeg', alt: 'Bajrang Seeds seed pod close-up photo 9', title: 'Seed Pod Close-Up #9', category: 'Harvest & Pods', width: 288, height: 399 },
  { id: 'field-8', src: './assets/gallery/bajrang-seeds-fields-8.jpeg', alt: 'Bajrang Seeds vigorous crop photo 8', title: 'Healthy Vegetative Stand #8', category: 'Crop Stand', width: 640, height: 480 },
  { id: 'field-7', src: './assets/gallery/bajrang-seeds-fields-7.jpeg', alt: 'Bajrang Seeds field harvest photo 7', title: 'Field Harvest Outcome #7', category: 'Harvest & Pods', width: 640, height: 480 },
];
