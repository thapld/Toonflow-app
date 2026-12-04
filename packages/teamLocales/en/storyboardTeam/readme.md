# Storyboard Creation Team

Local team example: `director` coordinates, `writer` drafts, and `reviewer` reviews. Members divide work through intra-team delegation capabilities; all members use only granted read permissions, and this example does not execute compute-consuming media generation tasks or write to the workspace automatically.

`team.json` declares members, delegation relationships, and resource access scopes. `members` stores prompts, `skills/storyboard` stores team-private skills, and `knowledge` stores private knowledge. "Private" means it is not registered in other teams' resource directories, not that the content is confidential from the local user.

Run `bun run build` to generate the `build/agents/storyboardTeam` directory and `storyboardTeam.agent.zip`. The first build in a development environment can be installed to `data/agents/storyboardTeam`; when that directory already exists, all changes inside it are preserved by default. When you confirm you want to completely replace the development installation copy with source files, run `NODE_ENV=dev bun run build --sync`; that command deletes files in the installed copy that no longer belong to the source.

External A2A access has its address, authentication, model, and workspace provided by the host. The team package itself contains no secrets and listens on no ports.
