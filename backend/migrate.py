import pymysql

conn = pymysql.connect(host='localhost', user='root', password='', database='eduverse_db')
cursor = conn.cursor()

try:
    cursor.execute("ALTER TABLE users ADD COLUMN course_id VARCHAR(50)")
    print("course_id added")
except Exception as e:
    print(f"course_id: {e}")

try:
    cursor.execute("ALTER TABLE users ADD COLUMN plan_type VARCHAR(20) DEFAULT 'mensuel'")
    print("plan_type added")
except Exception as e:
    print(f"plan_type: {e}")

conn.commit()
conn.close()
print("Done!")
