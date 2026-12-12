#!/bin/sh
# lab.js = 관측 자료 + 모형 + 탭, 그리고 _labkit 으로 index.html 을 만든다.
cd "$(dirname "$0")" && cat oni_data.js lab_main.js lab_real.js lab_tabs.js > lab.js && py -3.12 "D:\python_projects\_labkit\mklab.py" .
