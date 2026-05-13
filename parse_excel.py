import pandas as pd
import json
import sys

try:
    df = pd.read_excel(r"C:\Users\User\Downloads\nairobidrinks-co-ke-2026-04-29 (1).xlsx")
    records = df.to_dict(orient='records')
    with open(r"C:\Users\User\.gemini\antigravity\scratch\kunji-liquors\whiskeys.json", "w") as f:
        json.dump(records, f, indent=2)
    print("Success. Exported to whiskeys.json")
except Exception as e:
    print("Error with pandas:", e)
    
    # Try openpyxl
    try:
        from openpyxl import load_workbook
        wb = load_workbook(r"C:\Users\User\Downloads\nairobidrinks-co-ke-2026-04-29 (1).xlsx")
        ws = wb.active
        data = []
        headers = [cell.value for cell in ws[1]]
        for row in ws.iter_rows(min_row=2):
            row_data = {}
            for i, cell in enumerate(row):
                if i < len(headers):
                    row_data[headers[i]] = cell.value
            data.append(row_data)
        with open(r"C:\Users\User\.gemini\antigravity\scratch\kunji-liquors\whiskeys.json", "w") as f:
            json.dump(data, f, indent=2)
        print("Success with openpyxl. Exported to whiskeys.json")
    except Exception as e2:
        print("Error with openpyxl:", e2)
