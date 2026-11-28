HELPHALO - ANONYMOUS COMMUNITY ASSISTANCE PROTOTYPE
===================================================

WHAT THIS DEMO DOES
- Allows a visitor to submit a help request without creating an account.
- Generates a random temporary ticket ID.
- Uses simple keyword/category rules to assign High, Medium or Normal priority.
- Shows requests in Volunteer Desk and Admin Overview.
- Allows a volunteer to Accept and then Complete a request.
- Uses event zones selected manually; it does not use GPS or continuous location tracking.

IMPORTANT
This is a student demonstration prototype, not a real emergency dispatch service.
The priority engine is a rule-based demonstration, not a trained AI model.
Do not enter real names, phone numbers, addresses, or sensitive medical information.
For real emergencies, contact local emergency services or event medical staff.

REQUIREMENTS
- Python 3.9 or newer
- Internet connection only if you want to load the Google Fonts used by the page

RUN ON WINDOWS
1. Extract HelpHalo_Project.zip.
2. Open the extracted HelpHalo_Project folder.
3. Click the address bar in File Explorer, type cmd and press Enter.
4. Create a virtual environment:
      python -m venv venv
5. Activate it:
      venv\Scripts\activate
6. Install Flask:
      pip install -r requirements.txt
7. Start the website:
      python app.py
8. Open this address in your browser:
      http://127.0.0.1:5000

DEMO STEPS
1. In Request Help, select Medical assistance.
2. Select Zone B - Food Court.
3. Enter: "A visitor needs medical assistance."
4. Submit. Note the temporary ticket ID.
5. Open Volunteer Desk and click Accept.
6. Click Complete.
7. Open Admin Overview to see the request counts and status.

PROJECT STRUCTURE
HelpHalo_Project/
  app.py
  requirements.txt
  README.txt
  templates/
    index.html
  static/
    style.css
    app.js

NEXT DEVELOPMENT STEPS
- Add verified volunteer/admin login.
- Replace rule-based classification with a properly tested NLP model.
- Add consent-based, short-lived messaging.
- Add abuse reporting, rate limiting and audit logs.
- Define a strict data retention policy and security review before any real deployment.


PUBLIC DEPLOYMENT (RENDER)
1. Upload the contents of this folder to a GitHub repository.
2. On Render, choose New > Web Service and connect that repository.
3. Runtime: Python 3
4. Build command: pip install -r requirements.txt
5. Start command: gunicorn app:app
6. Choose the Free instance plan and deploy.
7. Render will provide a public https://...onrender.com URL.

NOTE: This demo uses SQLite on local storage. Free hosting storage may be
temporary, so requests can be lost after restarts/redeploys. Do not use this
prototype for real emergencies or store real personal/medical information.
