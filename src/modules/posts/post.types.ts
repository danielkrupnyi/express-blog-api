export interface IPost {
	author: string;
	title: string;
	content: string;
	picture: string;
}

export interface IPostUpdate extends IPost {
	_id: string;
}
