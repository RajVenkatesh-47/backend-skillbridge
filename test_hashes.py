import bcrypt

hashes = [
    (1, 'rajvenkatesh163@gmail.com', '$2b$12$Aup.NHNafjSwslapgeRAJegyv0t9sfnJMpXtI1KHmgta6vPbYl3fa'),
    (2, 'sureshpenta69@gmail.com', '$2b$12$uIPnnU8Poc/1zclaqObOfOkB5ZoctIpFS7.7K30oyoepXM0TVxsUC'),
    (3, 'test99@test.com', '$2b$12$mbRCIoDesl6omVngn32Bj./W/WSZ8uy8aozjWoygZHYfS16X/4ayW'),
    (4, 'test_new@test.com', '$2b$12$u8uMukSMinvLSTbQe./uAux0cSsvd7KZnZOP5mYYQY2a/R3ebdOX6'),
    (5, 'regtest@test.com', '$2b$12$X5kgO8oGU812.f3Kb8ESKuNPTEtFZalVcyFPQBv0FdFMdDT7jyQ6K')
]

passwords_to_try = ["password123", "test", "password", "Rajvenkatesh163@", "Sureshpenta69@", "12345678"]

for uid, email, h in hashes:
    print(f"User {email}:")
    for pwd in passwords_to_try:
        try:
            if bcrypt.checkpw(pwd.encode('utf-8'), h.encode('utf-8')):
                print(f"  MATCH! Password is '{pwd}'")
                break
        except Exception as e:
            print(f"  Error: {e}")
    else:
        print("  No match found in test list.")
