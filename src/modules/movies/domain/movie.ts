// Тестовый класс MovieModel из задания

type MovieProps = {
  isAdult: boolean;
  id: number;
  voteAverage: number;
  genreIds: number[]
}

export class MovieModel {
  readonly isAdult: boolean;
  readonly id: number;
  readonly voteAverage: number;
  readonly genreIds: number[];

  constructor(props: MovieProps) {
    this.isAdult = props.isAdult
    this.id = props.id
    this.voteAverage = props.voteAverage
    this.genreIds = props.genreIds
  }

  isHighlyRated(): boolean {
    return this.voteAverage >= 8
  }
}