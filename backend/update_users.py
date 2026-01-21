import pymysql

conn = pymysql.connect(host='localhost', user='root', password='', database='eduverse_db')
cursor = conn.cursor()

cursor.execute("UPDATE users SET course_id = 'web' WHERE course_id IS NULL OR course_id = ''")
print(f"Utilisateurs mis à jour: {cursor.rowcount}")

conn.commit()
conn.close()
print("Done!")
