export interface TagValue {
  name: string;
  code: string;
  color: string;
  src: string | null;
}

export interface TagGroup {
  name: string;
  code: string;
  values: TagValue[];
}

export interface MediaElement {
  title: string;
  description: string;
  type: string;
  contentType: string;
  originalName: string;
  src: string;
}

export interface ContentBlock {
  type: string;
  content?: string;
  title?: string;
  description?: string;
  element?: MediaElement;
}

export interface NewsMeta {
  elementMetaTitle: string;
  elementMetaKeywords: string;
  elementMetaDescription: string;
  elementPageTitle: string;
  elementOgImage: MediaElement | null;
}

export interface NextNews {
  id: number;
  code: string;
  date: string;
  title: string;
  tags: TagGroup[];
  picture: string;
}

export interface NewsItem {
  meta: NewsMeta;
  id: number;
  code: string;
  is_hide_list: boolean;
  date: string;
  title: string;
  tags: TagGroup[];
  content: ContentBlock[];
  advantage_slider_elements: null;
  advantage_slider_complex: null;
  next: NextNews | null;
}

export interface ApiResponse {
  status: string;
  data: {
    head: any[];
    result: NewsItem;
  };
  errors: any[];
}
