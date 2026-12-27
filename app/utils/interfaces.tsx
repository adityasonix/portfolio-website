export interface routeOptionType {
    routeOption : {
        id: string,
        text: string,
        icon: string,
        link: string
    },
    iteratorIndex : number
}

export interface expDetailType {
    expDetail : {
        id: string,
        timeline: string,
        title: string,
        expText: string
    }
}

export interface bookDetailType {
    id : number,
    originallang: string,
    titlejp : string,
    titleen : string,
    author : string,
    category : string,
    genre : string,
    publisher : string,
    cover : string,
    reviewtext: string,
    reviewtextdetail: string,
    dateadded: string,
    isfavorite: number
}

export type LanguageKey = "jp" | "en" | "hi";

export interface LangOption {
  key: LanguageKey;
  label: string;
}

export interface projectContentType {
    id : string,
    title : string,
    description : string,
    techstack : string[],
    imgUrl : string,
    footerLinks : string[]
}