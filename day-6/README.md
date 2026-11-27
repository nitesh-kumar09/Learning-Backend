# Day 6: MongoDB, Atlas, and Compass

This project connects an Express server to a MongoDB database with Mongoose. MongoDB Atlas hosts the database cluster in the cloud, and MongoDB Compass provides a graphical way to inspect the same cluster.

## How the pieces fit together

- **Atlas** is MongoDB's managed cloud service. It runs and maintains MongoDB deployments for you.
- A **cluster** is the MongoDB deployment that stores your databases and collections. Atlas connection strings point to a cluster; they do not point to a particular database by default.
- **Compass** is a desktop graphical client for browsing and managing MongoDB data. It connects to the cluster with a MongoDB connection string and database-user credentials.
- This **Express server** uses Mongoose, a Node.js library, to connect to the same cluster and work with data from application code.

Compass and the server are separate clients. Both connect to Atlas; Compass does not relay the server's database connection.

```text
MongoDB Compass ----+\
                    +----> MongoDB Atlas cluster ----> databases / collections / documents
Express + Mongoose-+
```

## Create an Atlas cluster and database user

1. Sign in to [MongoDB Atlas](https://cloud.mongodb.com/) and create an organization/project if needed.
2. Create a cluster (called a deployment in some Atlas screens). Choose a cloud provider and region, and select a suitable tier. Atlas options and free-tier availability can vary by region and account.
3. In the project, open **Security / Database & Network Access** (the exact navigation label may vary).
4. Under **Database Access**, add a database user. Set a username and a strong password, and grant only the permissions the app needs. For learning, a role scoped to the app's database is preferable to broad administrator access.
   - This is a **database user**, used by applications and Compass to authenticate to MongoDB. It is distinct from your Atlas website account.
   - Save the password securely. If it contains special characters, URL-encode it when putting it in a connection URI.
5. Under **Network Access / IP Access List**, add the public IP address of each machine that needs to connect (your development computer and, separately, the server's outbound IP). Atlas rejects connections from addresses not on this list. Avoid allowing access from anywhere except for a temporary, controlled troubleshooting case.
6. Wait until the cluster is ready.

## Connect Compass to the Atlas cluster

1. Install and open [MongoDB Compass](https://www.mongodb.com/products/tools/compass).
2. In Atlas, open the cluster's **Connect** dialog and choose **Compass** / **Connect with MongoDB Compass**.
3. Copy the provided `mongodb+srv://...` URI. It may contain a placeholder for the database username/password; substitute the database user's credentials if Atlas has not already filled them in.
4. Paste the URI into Compass and connect. Keep credentials private; do not commit a URI containing a real password.
5. Compass will show the databases the user is authorized to access. To create a database, use Compass's **Create Database** action and provide both a database name and an initial collection name. MongoDB creates databases when data is first stored, so an empty database may not appear yet.

## Connect this server to Atlas

The server reads its MongoDB URI from `DB_URL` using `dotenv`. Create a local `.env` file in the project root (next to `server.js`):

```env
DB_URL=mongodb+srv://<db_username>:<url_encoded_password>@<cluster-host>/<database_name>?retryWrites=true&w=majority
PORT=5000
```

Use the URI from Atlas's **Drivers** connection option as the starting point. Replace the username, password, and database name. The database name can be chosen in the URI; MongoDB will create it when the application first writes data to it. If the connection URI already includes query options, preserve them when adding a database name.

Start the development server from this directory:

```bash
npm run dev
```

`server.js` loads `.env`, asks Mongoose to connect with `DB_URL`, and starts the Express app on `PORT` (or port `5000` when it is unset). Keep `.env` out of version control and never share a real connection string. If the connection fails, check that the cluster is active, the database username/password are correct, the password is URL-encoded, and your current IP is in Atlas's IP access list.

## Connection string shape

```text
mongodb+srv://<username>:<password>@<cluster-host>/<database>?<options>
```

- `mongodb+srv` uses DNS SRV records so the driver can discover the cluster hosts.
- `<username>` and `<password>` are the Atlas **database user** credentials, not Atlas website login credentials.
- `<database>` is the default database for this connection. It may be created on the first write.
- Keep the full URI private because it contains credentials.

## References

- [Connect to an Atlas cluster](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/)
- [Configure Atlas database users](https://www.mongodb.com/docs/atlas/security-add-mongodb-users/)
- [Configure Atlas IP access list entries](https://www.mongodb.com/docs/atlas/security/ip-access-list/)
- [Connect Compass to MongoDB](https://www.mongodb.com/docs/compass/connect/)
