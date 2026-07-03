import sqlite3
conn = sqlite3.connect('skillbridge.db')
cursor = conn.cursor()
cursor.execute("UPDATE courses SET thumbnail = 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935' WHERE title = 'Python for Data Analytics'")
conn.commit()
conn.close()
