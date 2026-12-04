Week 11, video 2: Creating a database and a table

queries.sql holds the statements typed in the video, in order: CREATE SCHEMA, SHOW DATABASES, CREATE TABLE, the two INSERTs and the
two SELECTs. G00123456 is the example student ID: change it to your own, here and everywhere it appears.
Workbench runs everything in the editor tab when you click Run, so paste one statement at a time, as the video does.

load-database.sql builds the finished database in one go (the schema, the bakes table and all five rows). Use it to catch up, or
before video 3 if your database is not ready. To run it from a terminal, open one in this folder and type:

  mysql -u root -p -e "source load-database.sql"

On Windows, MySQL's programs are not on the path. In the VS Code terminal, tell it where they are first (once for each terminal):

  $env:Path += ';C:\Program Files\MySQL\MySQL Server 8.4\bin'

The backup in the video is made with:

  mysqldump -u root -p --databases G00123456 --result-file=G00123456.sql

and restored with:

  mysql -u root -p -e "source G00123456.sql"
