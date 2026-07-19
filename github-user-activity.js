const https = require('node:https');

// get username from command line arguments
const username = process.argv[2];

// validate username
if (!username) {
    console.error('Username is required');
    process.exit(1);
} 

// get user activity
console.log(username);

// get user activity
https.get( 
    // request options
    {
        hostname: 'api.github.com',
        path: `/users/${username}/events`,
        headers: {
            'User-Agent': 'github-user-activity'
        },
    },

    // response handler
    (res) => {
    let data = ''

    // data handler
    res.on('data', chunk =>{
        data += chunk;
    })
    // end handler
    res.on('end', () => {
        if (res.statusCode !== 200) {
            console.error(`Error: ${res.statusCode} - ${res.statusMessage}`);
            return;
        }

        // parse data to JSON
        const events = JSON.parse(data);

        // check if events is an array and has items
        if (!Array.isArray(events) || events.length === 0) {
            console.log('No recent activity found.');
            return;
            }

        // iterate over events
        events.forEach(event => {
            const repo = event.repo.name;

            if (event.type === 'PushEvent') {
                const branch = event.payload.ref
                ? event.payload.ref.split('/').pop()
                : 'a branch';
                console.log(`- Pushed to ${repo} (${branch})`);
            } else if (event.type === 'WatchEvent') {
                console.log(`- Starred ${repo}`);
            } else if (event.type === 'IssuesEvent') {
                console.log(`- ${event.payload.action} an issue on ${repo}`);
            } else {
                console.log(`- ${event.type} in ${repo}`);
            }
        })  
    })
    })
    // error handler
    .on('error', (err) => {
        console.error(`Request error: ${err.message}`);
        process.exit(1);
});
