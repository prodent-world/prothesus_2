import os
import csv
line_count = 1
directory_m = sorted(os.listdir('./files'), key=lambda x:int(x.replace('graph_2_1.html-', '').replace('.jpg','')))
with open('./graph_2_1.csv', mode='r') as csv_file:
    csv_reader = csv.DictReader(csv_file)
    for file in directory_m: 
        print(file)
        
        row = csv_reader.__next__()         
        os.rename('./files/%s'% file,'./files/%s'%file.replace('graph_2',row['ndent']).replace('1.html-%d'% line_count,row['soin_id']))
        line_count += 1
        