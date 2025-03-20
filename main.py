from pages.page import Page
from user import User


def main():
    defaul_page = Page("Easy Page", "", 0)
    default_user = User()

    default_user_file_path = "profile/sample_user.json"
    default_user.import_from_file(default_user_file_path)

    # Print the imported user data
    print("User data imported successfully:")
    print(f"First Name: {default_user.first_name}")
    print(f"Last Name: {default_user.last_name}")
    print(f"Email: {default_user.email}")
    print(f"IBAN: {default_user.iban}")
    print(f"Phone: {default_user.phone}")


if __name__ == "__main__":
    main()
