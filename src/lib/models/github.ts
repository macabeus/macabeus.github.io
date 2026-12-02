// Only the fields this site reads from https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user
export interface Repository {
  name: string;
  description: string | null;
  stargazers_count: number;
}
