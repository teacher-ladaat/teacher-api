import axios from "axios";

export const getRepoContents = async (req, res) => {
    const { name, repo, branch } = req.body;

    if (!name || !repo || !branch) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const url = `https://api.github.com/repos/${name}/${repo}/contents?ref=${branch}`;

    try {
        const githubUserAgent = process.env.GITHUB_USER_AGENT ?? 'MyAppName';
        const response = await axios.get(url, {
            headers: {
                'Accept': 'application/vnd.github.v3+json',
                'User-Agent': githubUserAgent, // GitHub API דורש User-Agent
            }
        });
        res.json(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ error: 'Repository not found or branch does not exist' });
        } else if (error.response && error.response.status === 403) {
            return res.status(403).json({ error: 'Access denied to private repository' });
        } else {
            res.status(500).json({ error: 'An error occurred while fetching the repository' });
        }
    }
}