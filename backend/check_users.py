import pymysql

conn = pymysql.connect(host='localhost', user='root', password='', database='eduverse_db')
cursor = conn.cursor()

cursor.execute("SELECT id, email, first_name, course_id, plan_type FROM users")
rows = cursor.fetchall()
for row in rows:
    print(row)

conn.close()
