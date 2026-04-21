import os
import glob

replacements = {
    "St. Jude Medical Center": "AIIMS New Delhi",
    "St. Jude Medical": "AIIMS New Delhi",
    "ST. JUDE": "AIIMS NEW DELHI",
    "St. Jude": "AIIMS",
    "Cedars-Sinai Specialty": "Medanta The Medicity",
    "CEDARS-SINAI": "MEDANTA",
    "Cedars-Sinai": "Medanta",
    "Stanford Hospital": "Fortis Healthcare",
    "Mayo Clinic": "Max Super Speciality",
    "Johns Hopkins": "Safdarjung Hospital",
    "Mount Sinai": "Manipal Hospitals",
    "UCLA Health Center": "Apollo Hospitals",
    "UCLA Medical Center": "Apollo Hospitals",
    "West Hollywood": "South Extension",
    "Beverly Grove": "Gurugram",
    "Los Angeles": "New Delhi",
    "California": "Delhi NCR",
    "North Atlantic": "North India",
    "West Coast": "West India",
    "East Coast": "East India",
    "2.4 miles": "3.8 km",
    "4.8 miles": "7.7 km",
    "miles": "km"
}

def replace_in_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()
    
    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)
        
    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for filepath in glob.glob('/Users/shauryatiwari/bedmgmt/src/pages/*.jsx') + glob.glob('/Users/shauryatiwari/bedmgmt/src/components/*.jsx'):
    replace_in_file(filepath)
