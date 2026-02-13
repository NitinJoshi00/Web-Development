import pyautogui

rno = input("enter roll no: ")
n = input("enter name: ").upper()

pyautogui.keyDown("alt")
pyautogui.press("tab")
pyautogui.keyUp("alt")
pyautogui.sleep(1)



while True:
    for k in "ABCDEFGHIJKLMNOPRSTUVWY":
        pyautogui.click(x=1068, y=408)
        pyautogui.write(f"25627{rno}")
        pyautogui.sleep(0.05)

        pyautogui.click(x=1074, y=437)
        pyautogui.write("81428")    
        pyautogui.sleep(0.05)

        pyautogui.click(x=1071, y=468)
        pyautogui.write(f"{n}{k}{rno[0:2]}8141")
        pyautogui.sleep(0.05)


        pyautogui.click(x=930, y=517)
        pyautogui.sleep(0.25)



        pyautogui.keyDown("ctrl")
        pyautogui.press("tab")
        pyautogui.keyUp("ctrl")
        pyautogui.sleep(0.25)



    if k =="Y":
        break
# print(pyautogui.position())


