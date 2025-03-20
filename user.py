import json


class User:
    def __init__(self, first_name: str = '', last_name: str = '', email: str = '', iban: str = '', phone: str = ''):
        self.first_name = first_name
        self.last_name = last_name
        self.email = email
        self.iban = iban
        self.phone = phone

    def import_from_file(self, file_path: str):
        """
        Imports user data from a JSON file.
        Expected JSON structure:
        {
            "first_name": "John",
            "last_name": "Doe",
            "email": "john.doe@example.com",
            "iban": "DE89370400440532013000",
            "phone": "+491234567890"
        }
        """
        try:
            with open(file_path, "r", encoding="utf-8") as file:
                data = json.load(file)

                self.first_name = data.get("first_name", "").strip()
                self.last_name = data.get("last_name", "").strip()
                self.email = data.get("email", "").strip()
                self.iban = data.get("iban", "").strip()
                self.phone = data.get("phone", "").strip()
        except FileNotFoundError:
            print(f"Error: File not found at {file_path}")
        except json.JSONDecodeError as jde:
            print(f"Error: Failed to decode JSON. {jde}")
        except Exception as e:
            print(f"An unexpected error occurred: {e}")
