import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import {
  LayoutDashboard, Search, Database, Package, Plus, Trash2,
  Eye, X, Upload, ArrowUpDown, FileText, Save, Menu,
  TrendingUp, DollarSign, BarChart2, Users, ChevronRight,
  Filter, Download, AlertCircle, CheckCircle2, ArrowUp, ArrowDown
} from 'lucide-react';

/* =========================================================
   DICIONÁRIOS
   ========================================================= */
const DESTINOS = { L1:'Loja de Itapicuru', L2:'Loja de Olindina', Ob:'Obras', F:'Fazenda', J:'Pessoal' };
const DESCRICOES = { F:'Funcionários', E:'Mercadorias', C:'Combustível', O:'Outros' };
const TIPOS = { D:'Dedutível', N:'Não Dedutível' };

const DEST_COLORS = { L1:'#3b82f6', L2:'#8b5cf6', Ob:'#f59e0b', F:'#10b981', J:'#ef4444' };
const DEST_BG = { L1:'#eff6ff', L2:'#f5f3ff', Ob:'#fffbeb', F:'#ecfdf5', J:'#fef2f2' };
const DESC_COLORS = ['#00205e','#3b82f6','#10b981','#f59e0b'];

const STORAGE_KEY_LANC = 'cruzadinha-v2-lancamentos';
const STORAGE_KEY_ENT = 'cruzadinha-v2-entregas-meta';
const STORAGE_KEY_PDF = (id) => `cruzadinha-v2-pdf-${id}`;

/* =========================================================
   DADOS REAIS — 829 lançamentos jan–mai/2026
   ========================================================= */
const _CSV = `02/01/2026,150,L2,E,N
02/01/2026,20,L2,O,N
02/01/2026,420,L2,C,D
02/01/2026,1778.70,L2,E,D
02/01/2026,2376.00,L2,E,D
02/01/2026,60,L2,C,D
02/01/2026,60,L2,C,D
02/01/2026,77,Ob,C,D
02/01/2026,200,L2,C,D
02/01/2026,515,F,C,D
02/01/2026,777,F,C,D
02/01/2026,800,L2,F,N
02/01/2026,450,Ob,F,N
02/01/2026,400,Ob,F,N
02/01/2026,350,Ob,F,N
02/01/2026,375,Ob,F,N
03/01/2026,150,J,F,N
03/01/2026,90,J,O,N
03/01/2026,3000,L2,F,N
03/01/2026,1500,L2,E,N
03/01/2026,500,J,F,N
03/01/2026,750,L2,F,N
03/01/2026,4000,L2,F,N
03/01/2026,65,F,C,D
03/01/2026,25,L1,O,N
03/01/2026,20,L1,O,N
03/01/2026,52,F,O,N
04/01/2026,1700,L1,F,N
04/01/2026,1600,L1,F,N
04/01/2026,1700,L1,F,D
04/01/2026,1700,L1,F,N
04/01/2026,1600,L1,F,N
04/01/2026,1600,L1,F,N
05/01/2026,1840,L2,E,N
05/01/2026,11,L2,O,N
05/01/2026,7.50,L2,O,N
05/01/2026,20,L2,O,D
05/01/2026,1357,L2,E,N
05/01/2026,3345,L2,E,D
05/01/2026,860,F,C,D
05/01/2026,56,L2,O,N
05/01/2026,750,L2,F,N
05/01/2026,1140,L1,E,N
05/01/2026,60,L1,C,D
05/01/2026,200,L1,C,D
05/01/2026,627,F,C,D
05/01/2026,44.99,F,C,D
05/01/2026,525,L1,E,N
05/01/2026,570,L1,E,N
05/01/2026,510,F,C,D
06/01/2026,1305.04,J,O,N
06/01/2026,50,J,O,N
06/01/2026,35,L2,O,N
06/01/2026,170,Ob,O,N
06/01/2026,20,Ob,O,N
06/01/2026,20,L2,O,N
06/01/2026,106,F,O,N
06/01/2026,500,L2,O,N
06/01/2026,430,Ob,O,N
06/01/2026,600,L2,C,D
06/01/2026,400,L2,C,D
06/01/2026,100,L2,C,D
06/01/2026,160,L2,C,D
06/01/2026,400,L2,O,N
06/01/2026,53.85,L1,C,D
06/01/2026,78,L1,C,D
06/01/2026,38.54,L1,O,N
07/01/2026,100,Ob,F,N
07/01/2026,1150,L2,E,N
07/01/2026,70,L2,O,N
07/01/2026,1200,L2,E,N
07/01/2026,110,L2,O,N
07/01/2026,142,L2,E,N
07/01/2026,200,F,C,D
07/01/2026,800,F,F,N
07/01/2026,7,F,O,N
07/01/2026,25,F,C,D
07/01/2026,940,L1,E,N
07/01/2026,1300,L1,O,N
07/01/2026,31,L1,O,N
07/01/2026,58.03,F,C,D
07/01/2026,90.72,F,O,N
08/01/2026,100,F,C,D
08/01/2026,760,F,C,D
08/01/2026,30,F,C,D
08/01/2026,730,J,O,N
08/01/2026,1700,L2,E,N
08/01/2026,1176,L2,E,D
08/01/2026,400,L2,C,D
08/01/2026,100,L2,C,D
08/01/2026,44.67,L1,O,N
08/01/2026,60,L1,C,D
08/01/2026,40,L1,O,N
08/01/2026,1200,L1,E,N
08/01/2026,525,L1,E,N
09/01/2026,1200,L2,E,N
09/01/2026,130,F,O,N
09/01/2026,754,L2,E,N
09/01/2026,880,F,C,D
09/01/2026,500,L2,C,D
09/01/2026,295.10,L2,C,D
09/01/2026,180.11,L2,C,D
09/01/2026,145,F,O,N
09/01/2026,600,L2,C,D
09/01/2026,600,L2,C,D
09/01/2026,600,L2,C,D
09/01/2026,116.80,Ob,O,N
09/01/2026,103,J,O,N
09/01/2026,40.80,F,C,D
09/01/2026,1345,L1,E,N
10/01/2026,50,J,O,N
10/01/2026,55,J,O,N
10/01/2026,10,J,O,N
10/01/2026,446.40,L2,O,N
10/01/2026,150,J,F,N
10/01/2026,4300,L2,E,N
10/01/2026,400,L2,F,N
10/01/2026,1000,L2,F,N
10/01/2026,16,J,O,N
10/01/2026,300,L2,F,N
10/01/2026,800,L2,F,N
10/01/2026,750,L2,F,N
10/01/2026,850,L2,F,N
10/01/2026,30,L1,O,N
10/01/2026,14,F,O,N
12/01/2026,650,L2,O,N
12/01/2026,3786,L2,E,D
12/01/2026,1100,L2,O,N
12/01/2026,840,L2,E,N
12/01/2026,20,F,O,N
12/01/2026,850,L2,E,N
12/01/2026,1470,F,O,N
12/01/2026,1630,F,O,N
12/01/2026,4566.80,L2,E,D
12/01/2026,0,L1,E,N
12/01/2026,1010,L1,E,N
13/01/2026,212,L2,C,D
13/01/2026,680,F,C,D
13/01/2026,25,L1,O,N
13/01/2026,1360,L1,E,N
13/01/2026,300,L1,O,N
14/01/2026,4500,L2,E,N
14/01/2026,1380,L2,E,N
14/01/2026,2916.80,L2,E,N
14/01/2026,1858,L2,E,N
14/01/2026,1983,L2,E,N
14/01/2026,11,L2,O,N
14/01/2026,480,L2,C,D
14/01/2026,5040,L2,E,N
14/01/2026,900,L2,O,N
14/01/2026,40,L2,O,N
14/01/2026,800,L2,O,N
14/01/2026,1500,L2,O,N
14/01/2026,300,L2,C,D
14/01/2026,100,Ob,C,D
14/01/2026,1600,F,C,D
14/01/2026,1000,L2,C,D
14/01/2026,710,F,C,D
14/01/2026,6470,F,C,D
14/01/2026,1000,L2,C,D
14/01/2026,560,L2,C,D
14/01/2026,385,F,C,D
14/01/2026,1000,L2,F,N
14/01/2026,1200,L1,E,N
14/01/2026,20,L1,O,N
14/01/2026,65,F,C,D
14/01/2026,62.60,L1,O,N
14/01/2026,99.48,F,O,N
14/01/2026,23.60,L1,O,N
14/01/2026,18.70,L1,O,N
14/01/2026,54,L1,O,N
14/01/2026,60,L1,C,D
15/01/2026,11400,L2,E,N
15/01/2026,450,L2,C,D
15/01/2026,300,J,C,D
15/01/2026,11,L2,O,N
15/01/2026,500,J,F,N
15/01/2026,104,L2,E,N
15/01/2026,800,L2,F,N
15/01/2026,800,L2,F,N
15/01/2026,95,L1,E,N
15/01/2026,50,L1,O,N
15/01/2026,50,L1,C,D
16/01/2026,15,L2,O,N
16/01/2026,20,L2,O,N
16/01/2026,200,L2,O,N
16/01/2026,1200,L2,E,N
16/01/2026,470.10,L2,E,N
16/01/2026,650,Ob,F,N
16/01/2026,400,Ob,F,N
16/01/2026,450,Ob,F,N
16/01/2026,4000,Ob,F,N
16/01/2026,4000,Ob,F,N
16/01/2026,144,L1,E,N
17/01/2026,14,J,O,N
17/01/2026,100,L2,F,D
17/01/2026,100,L2,E,D
17/01/2026,850,F,F,N
17/01/2026,750,F,F,N
17/01/2026,750,F,F,N
17/01/2026,300,L2,F,N
17/01/2026,350,F,F,N
17/01/2026,120,J,F,N
17/01/2026,400,L2,F,N
17/01/2026,11,L2,O,N
17/01/2026,800,L2,F,N
17/01/2026,200,L1,C,D
19/01/2026,510,L2,E,N
19/01/2026,180,F,C,D
19/01/2026,270,L2,E,N
19/01/2026,750,L2,F,N
19/01/2026,1480,L2,O,N
19/01/2026,20,Ob,O,N
19/01/2026,44,Ob,O,N
19/01/2026,100,L2,C,D
19/01/2026,60,L2,C,D
19/01/2026,40,L2,C,D
19/01/2026,260,L2,C,D
19/01/2026,100,L2,C,D
19/01/2026,20,J,C,D
19/01/2026,60,L2,C,D
19/01/2026,60,L1,C,D
19/01/2026,40.05,F,C,D
19/01/2026,525,L1,E,N
19/01/2026,340,L1,E,N
19/01/2026,601.85,L1,E,N
19/01/2026,30,F,C,D
20/01/2026,1610,L2,E,N
20/01/2026,393,F,C,D
20/01/2026,185,L2,C,D
20/01/2026,178,F,O,N
20/01/2026,188,F,O,N
20/01/2026,1300,L2,E,N
20/01/2026,100,F,C,D
20/01/2026,625,F,C,D
20/01/2026,60,L2,C,D
20/01/2026,757.80,F,C,D
20/01/2026,750,L2,F,N
20/01/2026,200,L2,O,N
20/01/2026,5,L1,O,N
20/01/2026,85.80,F,O,N
20/01/2026,35,L1,O,N
21/01/2026,330,L2,E,D
21/01/2026,1078,L2,C,D
21/01/2026,4580,L2,E,N
21/01/2026,972.15,L2,E,N
21/01/2026,300,F,C,D
21/01/2026,621.92,F,C,D
21/01/2026,400,L2,C,D
21/01/2026,185.38,L2,C,D
21/01/2026,360,F,C,D
21/01/2026,10,L1,O,N
21/01/2026,1300,L1,E,N
21/01/2026,40,L1,O,N
21/01/2026,10,L1,O,N
21/01/2026,910,L1,E,N
21/01/2026,60,L1,C,D
21/01/2026,70,L1,O,N
21/01/2026,60,L1,C,D
21/01/2026,60,F,O,N
21/01/2026,34,F,O,N
22/01/2026,85.50,L2,O,N
22/01/2026,100,L2,E,N
22/01/2026,11,L2,O,N
22/01/2026,16,L2,O,N
22/01/2026,400,L2,C,D
22/01/2026,285.60,J,O,N
22/01/2026,18,L2,O,N
22/01/2026,58,L2,O,N
22/01/2026,50,L2,O,N
22/01/2026,150,L1,E,N
22/01/2026,16,L1,O,N
22/01/2026,75,J,O,N
23/01/2026,1300,L2,E,N
23/01/2026,302,L2,C,D
23/01/2026,40,L2,C,D
23/01/2026,32,F,C,D
23/01/2026,313.55,L2,E,N
23/01/2026,82,F,O,N
23/01/2026,75,F,O,N
23/01/2026,1000,L2,E,N
23/01/2026,650,Ob,F,N
23/01/2026,450,Ob,F,N
23/01/2026,400,Ob,F,N
23/01/2026,400,Ob,F,N
23/01/2026,200,Ob,F,N
23/01/2026,650,Ob,F,N
23/01/2026,400,Ob,F,N
23/01/2026,1235,L1,E,N
23/01/2026,0,F,C,D
23/01/2026,25,L1,O,N
23/01/2026,46,L1,O,N
23/01/2026,15,L1,O,N
24/01/2026,352,Ob,O,N
24/01/2026,11,L2,O,N
24/01/2026,2100,L2,E,N
24/01/2026,20,J,O,N
24/01/2026,150,J,F,N
24/01/2026,24,J,O,N
24/01/2026,400,L2,F,N
24/01/2026,300,L2,F,N
24/01/2026,30,L2,O,N
24/01/2026,34,L2,C,D
24/01/2026,60,L2,C,D
24/01/2026,800,L2,F,N
24/01/2026,850,L2,O,N
24/01/2026,35,L1,O,N
24/01/2026,59.99,F,C,D
24/01/2026,25,L1,O,N
24/01/2026,48,F,C,D
26/01/2026,1300,L2,E,N
26/01/2026,48,F,C,D
26/01/2026,100,F,C,D
26/01/2026,11,L2,O,N
26/01/2026,750,L2,F,N
26/01/2026,760,L1,E,N
26/01/2026,58,F,C,D
26/01/2026,31,F,O,N
26/01/2026,19.99,F,C,D
27/01/2026,40,J,O,N
27/01/2026,20,L2,O,N
27/01/2026,120,L2,C,D
27/01/2026,350,L2,F,N
27/01/2026,1643,L2,E,D
27/01/2026,110.80,J,O,N
27/01/2026,960,F,C,D
27/01/2026,100,Ob,C,D
27/01/2026,220,F,C,D
27/01/2026,850,L2,E,N
27/01/2026,850,L2,F,N
27/01/2026,1300,L1,E,N
27/01/2026,38,L1,O,N
28/01/2026,39,L2,O,N
28/01/2026,4604,L2,E,D
28/01/2026,11,L2,O,N
28/01/2026,28500,L2,E,N
28/01/2026,1380,L2,E,N
28/01/2026,19000,L2,E,N
28/01/2026,970,F,C,D
28/01/2026,215,F,C,D
28/01/2026,1300,L2,E,N
28/01/2026,60,L2,C,D
28/01/2026,60,L2,C,D
28/01/2026,6,L2,O,N
28/01/2026,60,L1,C,D
28/01/2026,1230,L1,E,N
28/01/2026,1300,L1,E,N
29/01/2026,9490,Ob,O,N
29/01/2026,801,L2,E,N
29/01/2026,11,L2,O,N
29/01/2026,680,F,C,D
29/01/2026,500,F,C,D
30/01/2026,1560,L2,E,N
30/01/2026,650,Ob,F,N
30/01/2026,240,Ob,F,N
30/01/2026,500,Ob,F,N
30/01/2026,450,Ob,F,N
30/01/2026,400,Ob,F,N
30/01/2026,400,Ob,F,N
30/01/2026,650,Ob,F,N
30/01/2026,400,Ob,F,N
30/01/2026,500,J,F,N
30/01/2026,2152.25,L2,E,N
30/01/2026,1400,L2,E,N
30/01/2026,11,L2,O,N
30/01/2026,290,L2,E,N
30/01/2026,800,L2,F,N
30/01/2026,800,L2,F,N
30/01/2026,54,J,O,N
30/01/2026,1700,L1,E,N
30/01/2026,16,L1,O,N
30/01/2026,25,L1,O,N
30/01/2026,2157.92,L1,E,N
31/01/2026,17,J,O,N
31/01/2026,150,J,F,N
31/01/2026,423,L2,E,N
31/01/2026,400,L2,F,N
31/01/2026,300,L2,F,N
31/01/2026,20,L2,O,N
31/01/2026,15,L2,O,N
31/01/2026,20,F,C,D
31/01/2026,70,L2,O,N
31/01/2026,100,L2,C,D
31/01/2026,60,L2,C,D
31/01/2026,200,F,C,D
31/01/2026,267,F,C,D
31/01/2026,60,L2,C,D
31/01/2026,40,F,C,D
02/02/2026,19.20,F,O,N
02/02/2026,60,L1,C,D
02/02/2026,720,L1,E,N
02/02/2026,1950,L1,E,N
02/02/2026,59.96,F,C,D
02/02/2026,72.41,F,O,N
02/02/2026,1300,L2,E,N
02/02/2026,800.50,J,O,N
02/02/2026,60,L2,C,D
02/02/2026,100,L2,C,D
02/02/2026,500,L2,C,D
02/02/2026,1434.08,L2,E,D
02/02/2026,1832.50,L2,E,D
02/02/2026,48,F,C,D
02/02/2026,100,F,C,D
02/02/2026,160,L2,C,D
02/02/2026,450,F,C,D
03/02/2026,700,L1,E,N
03/02/2026,300,L1,O,N
03/02/2026,60,L1,C,D
03/02/2026,30.02,F,C,D
03/02/2026,11,L2,O,N
03/02/2026,1070,L2,E,N
03/02/2026,93,L2,C,D
03/02/2026,55,L2,O,N
04/02/2026,820,L1,E,N
04/02/2026,30,L1,O,N
04/02/2026,1700,L1,F,N
04/02/2026,1600,L1,F,N
04/02/2026,1700,L1,F,D
04/02/2026,1700,L1,F,N
04/02/2026,1600,L1,F,N
04/02/2026,1600,L1,F,N
04/02/2026,8530,L2,E,N
04/02/2026,400,F,C,D
04/02/2026,185,F,O,N
04/02/2026,320,F,O,N
04/02/2026,104,F,O,N
04/02/2026,109,F,O,N
04/02/2026,6530,L2,E,N
04/02/2026,880,F,C,D
04/02/2026,100,Ob,C,D
04/02/2026,50,L2,C,D
04/02/2026,2242.44,L2,E,D
04/02/2026,950,L2,F,N
04/02/2026,1000,L2,F,N
05/02/2026,2400,L1,E,N
05/02/2026,55,L1,O,N
05/02/2026,1600,L2,E,N
05/02/2026,11,L2,O,N
05/02/2026,360,L2,E,N
05/02/2026,950,L2,F,N
06/02/2026,1095,L1,E,N
06/02/2026,60,L1,C,D
06/02/2026,25,L1,O,N
06/02/2026,40,F,C,D
06/02/2026,40.50,F,O,N
06/02/2026,4800,F,O,N
06/02/2026,45.80,L1,O,N
06/02/2026,40,L2,O,N
06/02/2026,3697,L2,E,D
06/02/2026,1760,L2,E,D
06/02/2026,40,L2,O,N
06/02/2026,11,L2,O,N
06/02/2026,650,Ob,F,N
06/02/2026,400,Ob,F,N
06/02/2026,5325,L2,E,N
06/02/2026,500,Ob,F,N
06/02/2026,450,Ob,F,N
06/02/2026,4000,Ob,F,N
06/02/2026,400,Ob,F,N
06/02/2026,680,Ob,F,N
06/02/2026,400,Ob,F,N
06/02/2026,30.90,L2,O,N
07/02/2026,45,F,O,N
07/02/2026,20,L1,O,N
07/02/2026,12,J,O,N
07/02/2026,150,J,F,N
07/02/2026,450,L2,F,N
07/02/2026,300,L2,F,N
07/02/2026,11,L2,O,N
07/02/2026,175,F,O,N
07/02/2026,5,L2,O,N
07/02/2026,10,L2,O,N
08/02/2026,64,F,C,D
09/02/2026,740,L1,E,N
09/02/2026,21.20,L1,O,N
09/02/2026,60,L1,C,D
09/02/2026,1700,L2,E,N
09/02/2026,600,Ob,O,N
09/02/2026,100,L2,C,D
09/02/2026,60,L2,C,D
09/02/2026,715,F,C,D
09/02/2026,60,L2,C,D
09/02/2026,200,F,C,D
09/02/2026,1000,L2,C,D
09/02/2026,40,L2,C,D
09/02/2026,100,L2,C,D
09/02/2026,500,J,C,D
09/02/2026,130,L2,C,D
09/02/2026,2179,L2,E,D
09/02/2026,400,L2,C,D
10/02/2026,1045,L1,E,N
10/02/2026,30,L1,O,N
10/02/2026,60,L1,C,D
10/02/2026,16.60,F,O,N
10/02/2026,746,J,O,N
10/02/2026,1040,J,C,D
10/02/2026,300,L2,C,D
10/02/2026,1045,L2,E,N
10/02/2026,20,L2,O,N
10/02/2026,1000,J,O,N
10/02/2026,531,L2,E,N
10/02/2026,1050,L2,F,N
11/02/2026,17,F,O,N
11/02/2026,7,F,O,N
11/02/2026,30,F,C,D
11/02/2026,2550,L1,E,N
11/02/2026,895,L1,E,N
11/02/2026,1700,L2,E,N
11/02/2026,11,L2,O,N
11/02/2026,9000,L2,E,N
11/02/2026,1680,L2,E,N
11/02/2026,1250,L2,O,N
11/02/2026,700,Ob,C,D
11/02/2026,100,L2,C,D
11/02/2026,60,L2,C,D
11/02/2026,15,L2,C,D
11/02/2026,1059,L2,F,N
11/02/2026,950,L2,F,N
12/02/2026,5,L1,O,N
12/02/2026,21,F,O,N
12/02/2026,134,L1,E,N
12/02/2026,226,L2,E,N
12/02/2026,136,F,O,N
12/02/2026,752.35,J,O,N
12/02/2026,620,F,C,D
12/02/2026,900,L2,E,N
12/02/2026,11,L2,O,N
12/02/2026,1100,L2,F,N
13/02/2026,40,F,O,N
13/02/2026,980,L1,E,N
13/02/2026,15.10,F,O,N
13/02/2026,118,F,O,N
13/02/2026,300,L1,O,N
13/02/2026,60,L1,C,D
13/02/2026,200,L1,C,D
13/02/2026,640,L2,E,N
13/02/2026,706.20,J,O,N
13/02/2026,13379,L2,E,N
13/02/2026,2080,L2,E,N
13/02/2026,215,L2,C,D
13/02/2026,3324,L2,E,N
13/02/2026,650,Ob,F,N
13/02/2026,400,Ob,F,N
13/02/2026,500,Ob,F,N
13/02/2026,450,Ob,F,N
13/02/2026,400,Ob,F,N
13/02/2026,400,Ob,F,N
13/02/2026,650,Ob,F,N
13/02/2026,400,Ob,F,N
13/02/2026,208,L2,E,N
13/02/2026,1500,L2,F,N
13/02/2026,1500,L2,F,N
13/02/2026,700,F,C,D
14/02/2026,1900,L1,E,N
14/02/2026,58,F,C,D
14/02/2026,12,J,O,N
14/02/2026,11,L2,O,N
14/02/2026,3,J,O,N
14/02/2026,622,L2,E,N
14/02/2026,30,J,O,N
14/02/2026,50,L2,F,N
14/02/2026,2640,F,F,N
14/02/2026,800,F,F,N
14/02/2026,140,F,F,N
14/02/2026,300,L2,C,D
14/02/2026,58,L2,C,D
14/02/2026,30,F,C,D
14/02/2026,100,L2,C,D
14/02/2026,150,J,F,N
14/02/2026,450,L2,F,N
14/02/2026,900,L2,F,N
14/02/2026,300,L2,F,N
14/02/2026,850,L2,F,N
16/02/2026,40,F,C,D
17/02/2026,720,L1,E,N
17/02/2026,600,J,F,N
17/02/2026,1400,L2,F,N
17/02/2026,1260,L2,E,N
17/02/2026,900,L2,F,N
18/02/2026,520,L1,E,N
18/02/2026,3.50,L1,O,N
18/02/2026,2700,L1,E,N
18/02/2026,1320,L1,E,N
18/02/2026,60,L1,C,D
18/02/2026,500,L1,O,N
18/02/2026,3,J,O,N
18/02/2026,15,J,O,N
18/02/2026,11,L2,O,N
18/02/2026,1750,L2,E,N
18/02/2026,30,F,O,N
18/02/2026,200,L2,C,D
18/02/2026,100,L2,C,D
18/02/2026,47,F,C,D
18/02/2026,50,L2,C,D
18/02/2026,100,L2,C,D
18/02/2026,53,L2,C,D
18/02/2026,1120,L2,E,D
18/02/2026,20,L2,O,N
18/02/2026,15,L2,O,N
18/02/2026,800,L2,F,N
19/02/2026,97,F,O,N
19/02/2026,317,L2,E,N
19/02/2026,1765.70,L2,E,N
19/02/2026,485,F,C,D
19/02/2026,30,F,C,D
19/02/2026,300,F,C,D
19/02/2026,1400,L2,E,N
19/02/2026,6200,L2,E,N
19/02/2026,850,L2,F,N
20/02/2026,20,L1,O,N
20/02/2026,55.02,L1,C,D
20/02/2026,1088,L1,E,N
20/02/2026,8,L1,O,N
20/02/2026,100,L2,C,D
20/02/2026,60,L2,C,D
20/02/2026,2000,L2,O,N
20/02/2026,11,L2,O,N
20/02/2026,1800,L2,E,N
20/02/2026,100,L2,C,D
20/02/2026,465,Ob,C,D
20/02/2026,600,Ob,F,N
20/02/2026,320,F,F,N
20/02/2026,81,F,O,N
20/02/2026,41,Ob,O,N
20/02/2026,520,Ob,F,N
20/02/2026,320,Ob,F,N
20/02/2026,400,Ob,F,N
20/02/2026,260,Ob,F,N
20/02/2026,320,Ob,F,N
20/02/2026,320,L2,F,N
20/02/2026,850,L2,F,N
20/02/2026,100,L2,O,N
20/02/2026,40,L2,O,N
21/02/2026,64,F,C,D
21/02/2026,60,L1,C,D
21/02/2026,25,L1,O,N
21/02/2026,70,L1,O,N
21/02/2026,300,L1,O,N
21/02/2026,24,J,O,N
21/02/2026,300,L2,F,N
21/02/2026,4981.28,L2,E,D
21/02/2026,150,J,F,N
21/02/2026,450,L2,F,N
21/02/2026,60,L2,F,N
23/02/2026,800,L1,E,N
23/02/2026,40.01,F,C,D
23/02/2026,640,L2,C,D
24/02/2026,2230,L1,E,N
24/02/2026,540,L1,E,N
24/02/2026,500,L1,O,N
24/02/2026,1800,L2,E,N
24/02/2026,11,L2,O,N
24/02/2026,100,F,C,D
24/02/2026,349.50,Ob,O,N
24/02/2026,100,L2,C,D
24/02/2026,1700,L2,E,N
24/02/2026,3400,L2,E,D
24/02/2026,2230,L2,E,N
24/02/2026,750,L2,F,N
24/02/2026,100,L2,C,D
24/02/2026,1570,F,C,D
24/02/2026,60,L2,C,D
24/02/2026,60,L2,C,D
24/02/2026,20,L2,O,N
24/02/2026,1911,L2,E,D
24/02/2026,100,L2,C,D
24/02/2026,850,L2,F,N
24/02/2026,700,L2,F,N
24/02/2026,1911,L2,E,D
25/02/2026,2700,L1,E,N
25/02/2026,1149.50,L1,E,N
25/02/2026,190.15,F,O,N
25/02/2026,60,L1,C,D
25/02/2026,40,L2,O,N
25/02/2026,1364,L2,E,N
25/02/2026,2080,L2,E,N
25/02/2026,9550,L2,E,N
25/02/2026,11,L2,O,N
25/02/2026,270,F,C,D
25/02/2026,500,F,C,D
25/02/2026,205,L2,C,D
25/02/2026,400,F,C,D
25/02/2026,485,L2,C,D
25/02/2026,299,F,C,D
25/02/2026,1265,F,C,D
25/02/2026,263,F,C,D
25/02/2026,100,L2,C,D
25/02/2026,925,L2,F,N
26/02/2026,37.50,F,O,N
26/02/2026,234,L1,O,N
26/02/2026,850,L2,F,N
26/02/2026,500,L2,O,N
26/02/2026,92.50,Ob,O,N
26/02/2026,60,L2,C,D
26/02/2026,100,J,C,D
26/02/2026,1000,F,C,D
26/02/2026,995,L2,E,D
26/02/2026,1800,L2,E,N
26/02/2026,50,L2,O,N
27/02/2026,62,J,O,N
27/02/2026,1415,L1,E,N
27/02/2026,255,L1,E,N
27/02/2026,900,L2,E,N
27/02/2026,3458.25,L2,E,N
27/02/2026,300,L2,E,N
27/02/2026,2548,L2,E,D
27/02/2026,1911,L2,E,D
27/02/2026,15960,L2,E,N
27/02/2026,975,L2,F,N
28/02/2026,60,F,O,N
28/02/2026,25,J,O,N
28/02/2026,10,J,O,N
28/02/2026,18,J,O,N
28/02/2026,617,L2,E,N
28/02/2026,300,L2,F,N
28/02/2026,800,F,F,N
28/02/2026,350,F,F,N
28/02/2026,125,J,F,N
28/02/2026,450,L2,F,N
28/02/2026,850,L2,F,N
28/02/2026,45,L2,C,D
28/02/2026,100,L2,C,D
28/02/2026,900,F,C,D
28/02/2026,50,L2,C,D
02/03/2026,180,L1,E,N
02/03/2026,184,L1,E,N
02/03/2026,60,L1,C,D
02/03/2026,200,L1,C,D
02/03/2026,623,L1,E,N
02/03/2026,60,L1,C,D
04/03/2026,3600,L1,E,N
04/03/2026,31,F,O,N
04/03/2026,67.10,F,C,D
04/03/2026,500,F,O,N
04/03/2026,500,L1,O,N
04/03/2026,1700,L1,F,D
04/03/2026,1600,L1,F,D
04/03/2026,1700,L1,F,D
04/03/2026,1700,L1,F,D
04/03/2026,1600,L1,F,D
04/03/2026,1600,L1,F,D
05/03/2026,1595,L1,E,N
05/03/2026,35,L1,O,N
06/03/2026,68,J,O,N
06/03/2026,25,L1,O,N
09/03/2026,40,F,C,D
09/03/2026,20,L1,O,N
09/03/2026,88,L1,E,N
09/03/2026,2000,L1,E,N
09/03/2026,20,L1,O,N
09/03/2026,60,L1,C,D
10/03/2026,30,L1,O,N
10/03/2026,75,L1,E,N
10/03/2026,0,L1,O,N
10/03/2026,25,L1,O,N
10/03/2026,60,L1,C,D
11/03/2026,2000,L1,E,N
11/03/2026,7,L1,O,N
11/03/2026,19,F,O,N
11/03/2026,200,L1,C,D
11/03/2026,470,L1,E,N
12/03/2026,840,L1,E,N
12/03/2026,470,L1,E,N
12/03/2026,60,L1,C,D
12/03/2026,25,L1,O,N
12/03/2026,74,F,C,D
12/03/2026,920,L1,E,N
12/03/2026,222,L1,E,N
12/03/2026,76,F,O,N
13/03/2026,92,J,O,N
13/03/2026,865,L1,E,N
13/03/2026,55,F,C,D
14/03/2026,59.90,L1,C,D
14/03/2026,20,L1,O,N
16/03/2026,50,L1,C,D
16/03/2026,2000,L1,E,N
16/03/2026,60,L1,C,D
16/03/2026,20,F,O,N
17/03/2026,720,L1,E,N
17/03/2026,2200,L1,E,N
18/03/2026,36.50,J,O,N
18/03/2026,100,L1,E,N
19/03/2026,36,F,O,N
19/03/2026,65.40,F,C,D
19/03/2026,60,L1,C,D
19/03/2026,520,F,O,N
20/03/2026,1375.45,L1,E,N
20/03/2026,53,F,C,D
20/03/2026,30,L1,O,N
20/03/2026,570,L1,E,N
21/03/2026,60,L1,C,D
23/03/2026,20,F,O,N
23/03/2026,667,L1,E,N
23/03/2026,60,L1,C,D
24/03/2026,2100,L1,E,N
24/03/2026,55,F,O,N
24/03/2026,60,F,C,D
24/03/2026,60,L1,C,D
25/03/2026,5.75,L1,O,N
25/03/2026,3150,L1,E,N
25/03/2026,5.60,F,O,N
25/03/2026,20,L1,O,N
26/03/2026,235,L1,E,N
26/03/2026,55,F,C,D
26/03/2026,60,L1,C,D
27/03/2026,1036,L1,E,N
27/03/2026,30,L1,O,N
28/03/2026,280,F,F,N
28/03/2026,60,L1,C,D
28/03/2026,76,F,O,N
28/03/2026,60,L1,C,D
30/03/2026,60.51,J,O,N
30/03/2026,733.64,L1,E,N
30/03/2026,500,L1,O,N
31/03/2026,50,F,C,D
04/04/2026,1700,L1,F,D
04/04/2026,1600,L1,F,D
04/04/2026,1700,L1,F,D
04/04/2026,1700,L1,F,D
04/04/2026,1600,L1,F,D
04/04/2026,1600,L1,F,D
04/04/2026,1700,L1,F,D
04/05/2026,1700,L1,F,D
04/05/2026,1600,L1,F,D
04/05/2026,1700,L1,F,D
04/05/2026,1700,L1,F,D
04/05/2026,1600,L1,F,D
04/05/2026,1600,L1,F,D
04/05/2026,1700,L1,F,D
02/03/2026,100,L2,C,D
02/03/2026,11,L2,O,N
02/03/2026,268,L2,E,N
02/03/2026,5203.80,L2,E,D
02/03/2026,1800,L2,E,N
02/03/2026,26,L2,O,N
02/03/2026,280.90,L2,C,D
02/03/2026,8,L2,O,N
02/03/2026,600,J,F,D
02/03/2026,15000,L2,F,D
02/03/2026,9000,L2,F,D
02/03/2026,1800,L2,F,D
02/03/2026,400,L2,O,N
02/03/2026,300,L2,C,D
02/03/2026,300,L2,C,D
02/03/2026,770,F,C,D
02/03/2026,645,F,C,D
03/03/2026,40,L2,O,N
03/03/2026,700,F,C,D
03/03/2026,50,L2,C,D
03/03/2026,400,F,C,D
03/03/2026,700,L2,E,N
03/03/2026,1800,L2,E,N
04/03/2026,11,L2,O,N
04/03/2026,55,L2,O,N
04/03/2026,1900,L2,E,N
04/03/2026,81,F,O,N
04/03/2026,80,F,O,N
04/03/2026,2150,L2,E,N
04/03/2026,850,L2,F,D
04/03/2026,800,L2,F,D
04/03/2026,9750,L2,E,N
04/03/2026,1750,L2,E,N
04/03/2026,560,L2,C,D
04/03/2026,180,J,C,D
04/03/2026,100,L2,C,D
04/03/2026,102,L2,O,N
04/03/2026,800,Ob,O,N
05/03/2026,20,L2,O,N
05/03/2026,15,L2,O,N
05/03/2026,2000,L2,E,N
05/03/2026,242.80,L2,E,N
05/03/2026,24,J,O,N
05/03/2026,1800,L2,E,N
05/03/2026,11,L2,O,N
05/03/2026,600,L2,C,D
06/03/2026,6400,L2,O,N
06/03/2026,600,Ob,F,N
06/03/2026,520,Ob,F,N
06/03/2026,520,Ob,F,N
06/03/2026,400,Ob,F,N
06/03/2026,280,Ob,F,N
06/03/2026,1800,L2,E,N
06/03/2026,320,Ob,F,N
06/03/2026,40,L2,O,N
06/03/2026,2832,L2,E,N
06/03/2026,500,Ob,F,N
06/03/2026,450,Ob,F,N
06/03/2026,320,Ob,F,N
06/03/2026,2660.80,L2,E,N
06/03/2026,640,F,C,D
06/03/2026,40,L2,C,D
06/03/2026,175,F,C,D
06/03/2026,372,F,C,D
06/03/2026,325,F,C,D
06/03/2026,100,L2,C,D
06/03/2026,725,F,C,D
06/03/2026,40,L2,O,N
17/03/2026,600,L2,O,N
17/03/2026,1680,F,E,N
18/03/2026,3.45,J,O,N
18/03/2026,20000,L2,E,N
18/03/2026,30500,L2,E,N
18/03/2026,84,L2,O,N
18/03/2026,310,L2,C,D
18/03/2026,840,F,C,D
18/03/2026,100,F,C,D
18/03/2026,750,F,C,D
18/03/2026,90,L2,C,D
18/03/2026,100,F,C,D
18/03/2026,60,L2,O,D
18/03/2026,442,F,C,D
18/03/2026,1960,L2,E,N
18/03/2026,750,L2,F,D
18/03/2026,900,L2,F,D
18/03/2026,800,L2,F,D
19/03/2026,650,F,C,D
19/03/2026,640,F,C,D
19/03/2026,100,F,C,D
19/03/2026,11,L2,O,N
19/03/2026,1575,L2,E,N
19/03/2026,900,F,C,D
19/03/2026,60,L2,C,D
19/03/2026,50,L2,C,D
19/03/2026,1600,L2,E,N
19/03/2026,850,L2,F,D
20/03/2026,15,J,O,N
20/03/2026,1879,L2,E,N
20/03/2026,1050,L2,E,N
20/03/2026,500,L2,O,N
21/03/2026,10,J,O,N
21/03/2026,20,L2,O,N
21/03/2026,15,L2,O,N
21/03/2026,150,J,F,N
21/03/2026,10,J,O,N
21/03/2026,752,L2,E,N
21/03/2026,1750,L2,E,N
21/03/2026,300,L2,F,N
21/03/2026,100,L2,C,D
21/03/2026,100,L2,C,D
21/03/2026,60,L2,C,D
21/03/2026,19.90,L2,O,N
21/03/2026,450,L2,F,D
23/03/2026,2100,L2,E,N
23/03/2026,11,L2,O,N
23/03/2026,230,F,O,N
23/03/2026,12615,L2,E,N
23/03/2026,890,F,C,D
24/03/2026,750,L2,E,N
24/03/2026,750,F,C,D
24/03/2026,100,L2,C,D
24/03/2026,46,L2,C,D
24/03/2026,191,L2,E,N
24/03/2026,11,L2,O,N
24/03/2026,300,L2,C,D
24/03/2026,165,L2,O,N
24/03/2026,4850,L2,E,D
24/03/2026,750,L2,F,D
24/03/2026,750,L2,F,D
25/03/2026,50,L2,O,N
25/03/2026,23600,L2,E,N
25/03/2026,100,L2,E,N
25/03/2026,2100,L2,E,N
25/03/2026,1890,L2,E,N
25/03/2026,196,Ob,O,N
25/03/2026,60,L2,C,D
25/03/2026,30,J,C,D
25/03/2026,460,F,C,D
25/03/2026,100,L2,C,D
25/03/2026,300,F,C,D
25/03/2026,340,L2,C,D
25/03/2026,50,J,O,N
25/03/2026,925,L2,F,D
25/03/2026,300,L2,O,N
26/03/2026,8,L2,O,N
26/03/2026,1100,F,C,D
26/03/2026,100,F,C,D
26/03/2026,11,L2,O,N
26/03/2026,6100,L2,E,N
26/03/2026,300,L2,O,N
26/03/2026,1230,L2,E,N
26/03/2026,2000,L2,E,N
27/03/2026,362,L2,E,N
27/03/2026,11,L2,O,N
27/03/2026,975,L2,F,D
27/03/2026,300,L2,C,D
27/03/2026,40,L2,C,D
27/03/2026,60,L2,C,D
27/03/2026,100,L2,C,D
27/03/2026,958,F,C,D
27/03/2026,20,F,O,N
27/03/2026,40,L2,O,N
28/03/2026,11,J,O,N
28/03/2026,10,J,O,N
28/03/2026,4459,L2,E,N
28/03/2026,14,J,O,N
28/03/2026,300,L2,F,N
28/03/2026,185,J,F,N
28/03/2026,450,L2,O,N
28/03/2026,1030,F,C,D
30/03/2026,500,F,O,N
30/03/2026,403,F,O,N
30/03/2026,320,L2,E,N
30/03/2026,2000,L2,E,N
30/03/2026,2065,Ob,O,N
30/03/2026,6490,Ob,O,N
30/03/2026,3000,J,O,N
30/03/2026,850,L2,F,D
30/03/2026,216,Ob,O,N
30/03/2026,53,L2,C,D
30/03/2026,100,Ob,C,D
30/03/2026,670,F,C,D
30/03/2026,267,L2,C,D
30/03/2026,20,L2,O,N
30/03/2026,400,L2,C,D
31/03/2026,1000,L2,E,N
31/03/2026,1900,L2,E,N
31/03/2026,32250,L2,E,N
31/03/2026,11700,L2,E,N
31/03/2026,4380,L2,E,N
31/03/2026,545,F,C,D
06/03/2026,85,F,O,N
07/03/2026,5,J,O,N
07/03/2026,2100,L2,E,N
07/03/2026,300,L2,F,N
07/03/2026,30,L2,C,N
07/03/2026,150,J,F,N
07/03/2026,342,L2,F,N
07/03/2026,1500,J,O,N
07/03/2026,287,F,C,D
07/03/2026,100,L2,C,D
07/03/2026,170,L2,C,D
07/03/2026,420,F,C,D
07/03/2026,100,L2,C,D
07/03/2026,450,L2,F,D
07/03/2026,120,L2,F,D
09/03/2026,11,L2,O,N
09/03/2026,2562,L2,E,D
09/03/2026,300,F,C,D
09/03/2026,96.50,J,O,N
09/03/2026,2000,L2,E,N
09/03/2026,1379.36,L2,E,D
09/03/2026,750,L2,F,D
09/03/2026,750,L2,F,D
09/03/2026,100,L2,C,D
09/03/2026,307,F,C,D
09/03/2026,194,F,C,D
09/03/2026,300,F,C,D
09/03/2026,65,L2,C,D
09/03/2026,530,L2,C,D
10/03/2026,1509,L2,O,N
10/03/2026,1000,L2,E,N
10/03/2026,3250,L2,E,N
10/03/2026,750,L2,E,N
10/03/2026,451,F,C,D
10/03/2026,220,F,C,D
10/03/2026,465,F,C,D
10/03/2026,32.80,F,C,D
10/03/2026,381,F,C,D
10/03/2026,32.80,F,C,D
10/03/2026,420,F,C,D
10/03/2026,160,F,C,D
10/03/2026,42,L2,C,D
10/03/2026,400,L2,C,D
10/03/2026,60,L2,C,D
10/03/2026,1911,L2,E,D
10/03/2026,15,L2,O,N
10/03/2026,1100,L2,F,D
10/03/2026,700,L2,O,N
10/03/2026,925,L2,F,D
11/03/2026,1102,L2,E,N
11/03/2026,4.80,L2,O,N
11/03/2026,75,F,O,N
11/03/2026,394,F,C,D
11/03/2026,710,F,C,D
11/03/2026,1025,F,C,D
11/03/2026,11,L2,O,N
11/03/2026,60,L2,E,N
11/03/2026,253.80,L2,E,D
11/03/2026,850,L2,F,D
12/03/2026,1960,J,O,N
12/03/2026,272.50,L2,E,N
12/03/2026,1400,L2,E,N
12/03/2026,738,L2,E,N
12/03/2026,674,L2,E,N
12/03/2026,1500,L2,F,D
12/03/2026,1500,L2,F,D
13/03/2026,11,L2,O,N
13/03/2026,80,F,O,N
13/03/2026,317,L2,E,N
13/03/2026,1023,F,C,D
13/03/2026,975,L2,F,D
13/03/2026,400,L2,C,D
14/03/2026,470,Ob,O,N
14/03/2026,100,L2,C,D
14/03/2026,50,L2,C,D
14/03/2026,100,L2,C,D
14/03/2026,60,L2,C,D
14/03/2026,4620,L2,E,N
14/03/2026,819.03,F,C,D
14/03/2026,850.05,F,C,D
14/03/2026,150,F,C,D
14/03/2026,529.04,F,C,D
14/03/2026,492.01,F,C,D
14/03/2026,150,J,F,N
14/03/2026,6,J,O,N
14/03/2026,300,L2,F,N
14/03/2026,90,F,O,N
14/03/2026,450,L2,F,D
14/03/2026,850,L2,F,D
16/03/2026,320,L2,F,D
16/03/2026,11,L2,O,N
16/03/2026,144.30,J,O,N
16/03/2026,6,L2,C,D
16/03/2026,66,L2,O,N
16/03/2026,600,J,F,D
16/03/2026,4380,L2,E,N
16/03/2026,355,F,C,D
16/03/2026,820,F,C,D
16/03/2026,1325,F,C,D
16/03/2026,28,J,C,D
16/03/2026,100,L2,C,D
`;

const initialData = _CSV.trim().split('\n').map((line, i) => {
  const [date, val, dest, desc, tipo] = line.split(',');
  const [d, m, y] = date.split('/');
  return { id: i + 1, data: `${y}-${m}-${d}`, valor: parseFloat(val), destinoSigla: dest, descricaoSigla: desc, tipoSigla: tipo };
});

/* =========================================================
   HELPERS
   ========================================================= */
const fBRL = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0);
const fBRLShort = (v) => {
  if (v >= 1000000) return `R$${(v/1000000).toFixed(1)}M`;
  if (v >= 1000) return `R$${(v/1000).toFixed(0)}k`;
  return fBRL(v);
};
const fDate = (s) => { if (!s) return ''; const [y, m, d] = s.split('-'); return `${d}/${m}/${y}`; };
const mnName = (m) => ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'][m - 1];
const fileToB64 = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(f); });

/* =========================================================
   CUSTOM TOOLTIP
   ========================================================= */
const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'#0f172a', border:'1px solid rgba(255,255,255,0.1)', borderRadius:10, padding:'10px 14px', boxShadow:'0 8px 24px rgba(0,0,0,0.3)' }}>
      {label && <div style={{ color:'#94a3b8', fontSize:11, marginBottom:6, fontWeight:600 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ color:'#f8fafc', fontSize:12, display:'flex', alignItems:'center', gap:8, marginBottom: i < payload.length-1 ? 4 : 0 }}>
          <span style={{ display:'inline-block', width:8, height:8, borderRadius:2, background: p.color || p.fill || '#3b82f6' }} />
          <span style={{ color:'#94a3b8' }}>{p.name}:</span>
          <span style={{ fontWeight:700 }}>{fBRL(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

/* =========================================================
   KPI CARD — Estilo Zarss com mini sparkline area colorida
   ========================================================= */
/* =========================================================
   AUTO-FIT TEXT — reduz a fonte até o texto caber em uma linha
   ========================================================= */
const AutoFitText = ({ children, max = 24, min = 12, style = {} }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const [fontSize, setFontSize] = useState(max);

  useEffect(() => {
    const fit = () => {
      const container = containerRef.current;
      const text = textRef.current;
      if (!container || !text) return;
      let size = max;
      text.style.fontSize = size + 'px';
      const containerWidth = container.offsetWidth;
      // reduz gradualmente até caber, com limite mínimo
      while (text.scrollWidth > containerWidth && size > min) {
        size -= 1;
        text.style.fontSize = size + 'px';
      }
      setFontSize(size);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [children, max, min]);

  return (
    <div ref={containerRef} style={{ width:'100%', overflow:'hidden' }}>
      <span ref={textRef} style={{ ...style, fontSize, whiteSpace:'nowrap', display:'inline-block' }}>
        {children}
      </span>
    </div>
  );
};

const KPICard = ({ label, value, sub, color = '#3b82f6', bg = '#eff6ff', icon: Icon, badge, pct }) => (
  <div style={{
    background:'#fff', borderRadius:16, padding:'20px 22px',
    boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
    border:'1px solid rgba(0,0,0,0.05)',
    display:'flex', flexDirection:'column', gap:14,
    transition:'transform .15s, box-shadow .15s',
  }}
    onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.1)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)'; }}
  >
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
      <span style={{ fontSize:11, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.08em' }}>{label}</span>
      {Icon && (
        <div style={{ background: bg, borderRadius:10, padding:9, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Icon size={15} style={{ color }} />
        </div>
      )}
    </div>
    <AutoFitText max={24} min={13} style={{ fontWeight:800, color:'#0f172a', lineHeight:1.15, letterSpacing:'-0.02em' }}>{value}</AutoFitText>
    {(sub || badge || pct !== undefined) && (
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        {sub && <div style={{ fontSize:12, color:'#64748b', fontWeight:500 }}>{sub}</div>}
        {pct !== undefined && (
          <div style={{ display:'flex', alignItems:'center', gap:3, fontSize:11, fontWeight:700, color: pct >= 0 ? '#10b981' : '#ef4444',
            background: pct >= 0 ? '#ecfdf5' : '#fef2f2', padding:'3px 8px', borderRadius:20 }}>
            {pct >= 0 ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
            {Math.abs(pct).toFixed(1)}%
          </div>
        )}
      </div>
    )}
  </div>
);

/* =========================================================
   CARD BASE
   ========================================================= */
const Card = ({ title, children, action, noPad }) => (
  <div style={{
    background:'#fff', borderRadius:16, overflow:'hidden',
    boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
    border:'1px solid rgba(0,0,0,0.05)',
  }}>
    {title && (
      <div style={{ padding:'16px 20px 14px', borderBottom:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:13, fontWeight:700, color:'#0f172a', letterSpacing:'-0.01em' }}>{title}</span>
        {action}
      </div>
    )}
    <div style={noPad ? {} : { padding:'16px 20px' }}>
      {children}
    </div>
  </div>
);

const ChartCard = ({ title, children, h = 280 }) => (
  <div style={{
    background:'#fff', borderRadius:16, overflow:'hidden',
    boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
    border:'1px solid rgba(0,0,0,0.05)',
  }}>
    <div style={{ padding:'16px 20px 14px', borderBottom:'1px solid #f1f5f9' }}>
      <span style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>{title}</span>
    </div>
    <div style={{ padding:'16px 20px' }}>
      <div style={{ width:'100%', height: h }}>
        <ResponsiveContainer>{children}</ResponsiveContainer>
      </div>
    </div>
  </div>
);

/* =========================================================
   BADGE
   ========================================================= */
const Badge = ({ tipo }) => {
  const d = tipo === 'D' || tipo === 'Dedutível';
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:4,
      padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700,
      background: d ? '#dbeafe' : '#fef9c3',
      color: d ? '#1d4ed8' : '#854d0e',
    }}>
      <span style={{ width:5, height:5, borderRadius:'50%', background: d ? '#3b82f6' : '#eab308', display:'inline-block' }} />
      {d ? 'Dedutível' : 'Não Dedutível'}
    </span>
  );
};

/* =========================================================
   SELECT / INPUT ESTILIZADOS
   ========================================================= */
const Sel = ({ label, value, onChange, children }) => (
  <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
    {label && <label style={{ fontSize:11, fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.07em' }}>{label}</label>}
    <div style={{ position:'relative' }}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background:'#fff', border:'1.5px solid #e2e8f0', borderRadius:10,
          color:'#0f172a', fontSize:13, fontWeight:500,
          padding:'10px 36px 10px 12px', outline:'none', cursor:'pointer', width:'100%',
          appearance:'none', WebkitAppearance:'none',
          boxShadow:'0 1px 2px rgba(0,0,0,0.04)',
          transition:'border-color .15s, box-shadow .15s',
        }}
        onFocus={e => { e.target.style.borderColor='#3b82f6'; e.target.style.boxShadow='0 0 0 3px rgba(59,130,246,0.1)'; }}
        onBlur={e => { e.target.style.borderColor='#e2e8f0'; e.target.style.boxShadow='0 1px 2px rgba(0,0,0,0.04)'; }}
      >{children}</select>
      <div style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', pointerEvents:'none', color:'#94a3b8' }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
    </div>
  </div>
);

const Inp = ({ label, value, onChange, type = 'text', placeholder, hasError }) => (
  <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
    {label && <label style={{ fontSize:11, fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.07em' }}>{label}</label>}
    <input
      type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      style={{
        background:'#fff', border:`1.5px solid ${hasError ? '#ef4444' : '#e2e8f0'}`, borderRadius:10,
        color:'#0f172a', fontSize:13, fontWeight:500, padding:'10px 12px', outline:'none', width:'100%',
        boxShadow: hasError ? '0 0 0 3px rgba(239,68,68,0.1)' : '0 1px 2px rgba(0,0,0,0.04)',
        transition:'border-color .15s, box-shadow .15s',
      }}
      onFocus={e => { if (!hasError) { e.target.style.borderColor='#3b82f6'; e.target.style.boxShadow='0 0 0 3px rgba(59,130,246,0.1)'; }}}
      onBlur={e => { if (!hasError) { e.target.style.borderColor='#e2e8f0'; e.target.style.boxShadow='0 1px 2px rgba(0,0,0,0.04)'; }}}
    />
  </div>
);

/* =========================================================
   DATATABLE
   ========================================================= */
const DataTable = ({ data, columns, pageSize = 20, searchable = false, defSort = null }) => {
  const [page, setPage] = useState(1);
  const [sk, setSk] = useState(defSort?.key || null);
  const [sd, setSd] = useState(defSort?.dir || 'asc');
  const [search, setSearch] = useState('');
  useEffect(() => { setPage(1); }, [data.length, search]);

  const filt = useMemo(() => {
    if (!searchable || !search) return data;
    const q = search.toLowerCase();
    return data.filter(row => columns.some(c => String(c.acc(row)).toLowerCase().includes(q)));
  }, [data, search, columns, searchable]);

  const sorted = useMemo(() => {
    if (!sk) return filt;
    const col = columns.find(c => c.key === sk);
    if (!col) return filt;
    return [...filt].sort((a, b) => {
      const va = col.sv ? col.sv(a) : col.acc(a);
      const vb = col.sv ? col.sv(b) : col.acc(b);
      return va < vb ? (sd === 'asc' ? -1 : 1) : va > vb ? (sd === 'asc' ? 1 : -1) : 0;
    });
  }, [filt, sk, sd, columns]);

  const total = Math.max(1, Math.ceil(sorted.length / pageSize));
  const cur = Math.min(page, total);
  const rows = sorted.slice((cur - 1) * pageSize, cur * pageSize);
  const tSort = (key) => { if (sk === key) setSd(d => d === 'asc' ? 'desc' : 'asc'); else { setSk(key); setSd('asc'); } };

  return (
    <div>
      {searchable && (
        <div style={{ padding:'12px 16px', borderBottom:'1px solid #f1f5f9' }}>
          <div style={{ position:'relative' }}>
            <Search size={14} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }} />
            <input
              type="text" placeholder="Buscar em todos os campos..." value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width:'100%', background:'#f8fafc', border:'1.5px solid #e2e8f0', borderRadius:10, color:'#0f172a', fontSize:13, padding:'9px 12px 9px 36px', outline:'none', boxSizing:'border-box' }}
            />
          </div>
        </div>
      )}
      <div style={{ overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
          <thead>
            <tr style={{ background:'#00205e' }}>
              {columns.map(c => (
                <th key={c.key} style={{ padding:'12px 16px', textAlign:'left', color:'#fff', fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.07em', whiteSpace:'nowrap' }}>
                  <button onClick={() => tSort(c.key)} style={{ background:'none', border:'none', color:'#fff', cursor:'pointer', display:'flex', alignItems:'center', gap:4, fontSize:11, fontWeight:700, padding:0 }}>
                    {c.label}
                    <span style={{ opacity: sk === c.key ? 1 : 0.35 }}>
                      {sk === c.key ? (sd === 'asc' ? <ArrowUp size={10} /> : <ArrowDown size={10} />) : <ArrowUpDown size={10} />}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={columns.length} style={{ padding:40, textAlign:'center', color:'#94a3b8', fontSize:13 }}>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
                  <AlertCircle size={28} style={{ opacity:0.4 }} />
                  Nenhum registro encontrado.
                </div>
              </td></tr>
            ) : rows.map((row, i) => (
              <tr key={row.id || i}
                style={{ background: i % 2 === 0 ? '#fff' : '#fafbfc', transition:'background .1s', cursor:'default' }}
                onMouseEnter={e => e.currentTarget.style.background = '#eff6ff'}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? '#fff' : '#fafbfc'}
              >
                {columns.map(c => (
                  <td key={c.key} style={{ padding:'11px 16px', color:'#1e293b', borderBottom:'1px solid #f1f5f9' }}>
                    {c.render ? c.render(row) : c.acc(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 16px', borderTop:'1px solid #f1f5f9', fontSize:12, color:'#64748b' }}>
        <span style={{ fontWeight:500 }}>{rows.length} de {sorted.length} registros</span>
        <div style={{ display:'flex', gap:6, alignItems:'center' }}>
          <button onClick={() => setPage(1)} disabled={cur <= 1}
            style={{ padding:'5px 10px', border:'1.5px solid #e2e8f0', borderRadius:8, background: cur <= 1 ? '#f8fafc' : '#fff', color: cur <= 1 ? '#cbd5e1' : '#374151', cursor: cur <= 1 ? 'not-allowed' : 'pointer', fontSize:11, fontWeight:600 }}>«</button>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={cur <= 1}
            style={{ padding:'5px 12px', border:'1.5px solid #e2e8f0', borderRadius:8, background: cur <= 1 ? '#f8fafc' : '#fff', color: cur <= 1 ? '#cbd5e1' : '#374151', cursor: cur <= 1 ? 'not-allowed' : 'pointer', fontSize:12, fontWeight:600 }}>‹</button>
          <span style={{ fontWeight:700, color:'#0f172a', padding:'0 4px' }}>{cur} / {total}</span>
          <button onClick={() => setPage(p => Math.min(total, p + 1))} disabled={cur >= total}
            style={{ padding:'5px 12px', border:'1.5px solid #e2e8f0', borderRadius:8, background: cur >= total ? '#f8fafc' : '#fff', color: cur >= total ? '#cbd5e1' : '#374151', cursor: cur >= total ? 'not-allowed' : 'pointer', fontSize:12, fontWeight:600 }}>›</button>
          <button onClick={() => setPage(total)} disabled={cur >= total}
            style={{ padding:'5px 10px', border:'1.5px solid #e2e8f0', borderRadius:8, background: cur >= total ? '#f8fafc' : '#fff', color: cur >= total ? '#cbd5e1' : '#374151', cursor: cur >= total ? 'not-allowed' : 'pointer', fontSize:11, fontWeight:600 }}>»</button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   PROGRESS BAR
   ========================================================= */
const ProgressBar = ({ value, max, total, color = '#3b82f6', label }) => {
  const barPct  = max   > 0 ? Math.min(100, (value / max)   * 100) : 0; // largura da barra (relativa ao maior)
  const showPct = total > 0 ? Math.min(100, (value / total) * 100) : 0; // % exibido (relativa ao total)
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:12, fontWeight:600, color:'#374151' }}>{label}</span>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <span style={{ fontSize:11, color:'#64748b' }}>{showPct.toFixed(1)}%</span>
          <span style={{ fontSize:12, fontWeight:700, color:'#0f172a' }}>{fBRL(value)}</span>
        </div>
      </div>
      <div style={{ height:8, background:'#f1f5f9', borderRadius:99, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${barPct}%`, background: color, borderRadius:99, transition:'width .4s ease' }} />
      </div>
    </div>
  );
};

/* =========================================================
   ABA 1 — VISÃO GERAL
   ========================================================= */
const OverviewTab = ({ lancamentos }) => {
  const stats = useMemo(() => {
    const total = lancamentos.reduce((s, l) => s + l.valor, 0);
    const ded = lancamentos.filter(l => l.tipoSigla === 'D').reduce((s, l) => s + l.valor, 0);
    const nd = total - ded;
    const pDest = {}; const pDesc = {}; const qDest = {}; const qDesc = {};
    lancamentos.forEach(l => {
      pDest[l.destinoSigla] = (pDest[l.destinoSigla] || 0) + l.valor;
      pDesc[l.descricaoSigla] = (pDesc[l.descricaoSigla] || 0) + l.valor;
      qDest[l.destinoSigla] = (qDest[l.destinoSigla] || 0) + 1;
      qDesc[l.descricaoSigla] = (qDesc[l.descricaoSigla] || 0) + 1;
    });
    const maiorD = Object.entries(pDest).sort((a, b) => b[1] - a[1])[0] || ['', 0];
    return { total, ded, nd, pDest, pDesc, qDest, qDesc, maiorD };
  }, [lancamentos]);

  const destChart = useMemo(() => Object.entries(stats.pDest).map(([s, v]) => ({ name: DESTINOS[s]?.split(' ').pop(), valor: v, sigla: s })).sort((a, b) => b.valor - a.valor), [stats]);
  const descChart = useMemo(() => Object.entries(stats.pDesc).map(([s, v]) => ({ name: DESCRICOES[s], value: v })), [stats]);
  const monthlyChart = useMemo(() => {
    const by = {};
    lancamentos.forEach(l => {
      const [y, m] = l.data.split('-');
      const k = `${mnName(parseInt(m))}/${y.slice(2)}`;
      if (!by[k]) { by[k] = { mes: k, sk: y + m }; Object.values(DESTINOS).forEach(n => by[k][n.split(' ').pop()] = 0); }
      by[k][DESTINOS[l.destinoSigla]?.split(' ').pop()] += l.valor;
    });
    return Object.values(by).sort((a, b) => a.sk.localeCompare(b.sk));
  }, [lancamentos]);

  const dedChart = useMemo(() => {
    const by = {};
    Object.entries(DESTINOS).forEach(([s, n]) => by[s] = { name: n.split(' ').pop(), Dedutível: 0, 'Não Ded.': 0 });
    lancamentos.forEach(l => { by[l.destinoSigla][l.tipoSigla === 'D' ? 'Dedutível' : 'Não Ded.'] += l.valor; });
    return Object.values(by);
  }, [lancamentos]);

  const rankDest = useMemo(() => Object.entries(stats.pDest).map(([s, v]) => ({
    sigla: s, nome: DESTINOS[s], total: v, qtd: stats.qDest[s] || 0, pct: stats.total ? v / stats.total * 100 : 0,
  })).sort((a, b) => b.total - a.total), [stats]);

  const rankDesc = useMemo(() => Object.entries(stats.pDesc).map(([s, v]) => ({
    sigla: s, nome: DESCRICOES[s], total: v, qtd: stats.qDesc[s] || 0, pct: stats.total ? v / stats.total * 100 : 0,
  })).sort((a, b) => b.total - a.total), [stats]);

  const maxDest = rankDest[0]?.total || 1;
  const maxDesc = rankDesc[0]?.total || 1;

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      {/* KPI Row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))', gap:14 }}>
        <KPICard label="Total no Período" value={fBRL(stats.total)} sub={`${lancamentos.length} lançamentos`} color="#00205e" bg="#e8edf7" icon={DollarSign} />
        <KPICard label="Gastos Dedutíveis" value={fBRL(stats.ded)} sub={`${(stats.ded/stats.total*100).toFixed(1)}% do total`} color="#10b981" bg="#ecfdf5" icon={CheckCircle2} pct={(stats.ded/stats.total*100)} />
        <KPICard label="Não Dedutível" value={fBRL(stats.nd)} sub={`${(stats.nd/stats.total*100).toFixed(1)}% do total`} color="#f59e0b" bg="#fffbeb" icon={AlertCircle} />
        <KPICard label="Lançamentos" value={lancamentos.length.toLocaleString('pt-BR')} sub="registros no período" color="#8b5cf6" bg="#f5f3ff" icon={BarChart2} />
        <KPICard label="Maior Destino" value={DESTINOS[stats.maiorD[0]]?.split(' ').pop() || '—'} sub={fBRL(stats.maiorD[1])} color="#ef4444" bg="#fef2f2" icon={TrendingUp} />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))', gap:16 }}>
        <ChartCard title="Gastos por Destino" h={260}>
          <BarChart data={destChart} margin={{ top:5, right:10, left:0, bottom:5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize:11, fill:'#94a3b8', fontWeight:500 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:10, fill:'#94a3b8' }} tickFormatter={fBRLShort} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTip />} cursor={{ fill:'rgba(59,130,246,0.06)', radius:4 }} />
            <Bar dataKey="valor" name="Total" radius={[6,6,0,0]}>
              {destChart.map((e, i) => <Cell key={i} fill={DEST_COLORS[e.sigla] || '#3b82f6'} />)}
            </Bar>
          </BarChart>
        </ChartCard>

        <ChartCard title="Distribuição por Categoria" h={260}>
          <PieChart>
            <Pie data={descChart} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={60} stroke="none" paddingAngle={3}>
              {descChart.map((_, i) => <Cell key={i} fill={DESC_COLORS[i % DESC_COLORS.length]} />)}
            </Pie>
            <Tooltip content={<ChartTip />} />
            <Legend wrapperStyle={{ fontSize:12, color:'#475569', paddingTop:8 }} iconType="circle" iconSize={8} />
          </PieChart>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))', gap:16 }}>
        <ChartCard title="Evolução Mensal por Destino" h={260}>
          <BarChart data={monthlyChart} margin={{ top:5, right:10, left:0, bottom:5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="mes" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:10, fill:'#94a3b8' }} tickFormatter={fBRLShort} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTip />} cursor={{ fill:'rgba(59,130,246,0.06)' }} />
            <Legend wrapperStyle={{ fontSize:11, color:'#475569' }} iconType="circle" iconSize={8} />
            {Object.entries(DESTINOS).map(([s, n], i) => (
              <Bar key={s} dataKey={n.split(' ').pop()} stackId="a" fill={DEST_COLORS[s]} />
            ))}
          </BarChart>
        </ChartCard>

        <ChartCard title="Dedutível vs Não Dedutível por Destino" h={260}>
          <BarChart data={dedChart} layout="vertical" margin={{ top:5, right:10, left:45, bottom:5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis type="number" tick={{ fontSize:10, fill:'#94a3b8' }} tickFormatter={fBRLShort} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fontSize:11, fill:'#64748b', fontWeight:500 }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTip />} cursor={{ fill:'rgba(59,130,246,0.06)' }} />
            <Legend wrapperStyle={{ fontSize:11, color:'#475569' }} iconType="circle" iconSize={8} />
            <Bar dataKey="Dedutível" fill="#00205e" radius={[0,4,4,0]} />
            <Bar dataKey="Não Ded." fill="#8b5cf6" radius={[0,4,4,0]} />
          </BarChart>
        </ChartCard>
      </div>

      {/* Rankings */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))', gap:16 }}>
        {[
          { title:'Ranking por Destino', rows: rankDest, max: maxDest, getColor: (r) => DEST_COLORS[r.sigla] || '#3b82f6' },
          { title:'Ranking por Categoria', rows: rankDesc, max: maxDesc, getColor: (_, i) => DESC_COLORS[i] || '#3b82f6' },
        ].map(({ title, rows, max, getColor }) => (
          <Card key={title} title={title}>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {rows.map((r, i) => (
                <ProgressBar key={r.nome} label={r.nome} value={r.total} max={max} total={stats.total} color={getColor(r, i)} />
              ))}
            </div>
            <div style={{ marginTop:16, paddingTop:14, borderTop:'1px solid #f1f5f9' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:12 }}>
                <thead>
                  <tr>
                    {['#','Nome','Qtd','Total'].map(h => (
                      <th key={h} style={{ padding:'4px 8px', textAlign: h==='Total'?'right':'left', fontSize:10, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.06em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.nome}>
                      <td style={{ padding:'6px 8px', color:'#64748b', fontWeight:700, fontSize:11 }}>
                        <span style={{ background: i===0?'#fef9c3':i===1?'#f1f5f9':'#f8fafc', color: i===0?'#854d0e':i===1?'#475569':'#94a3b8', padding:'1px 7px', borderRadius:20, fontSize:10, fontWeight:800 }}>#{i+1}</span>
                      </td>
                      <td style={{ padding:'6px 8px', color:'#374151', fontWeight:500 }}>{r.nome}</td>
                      <td style={{ padding:'6px 8px', color:'#64748b' }}>{r.qtd}</td>
                      <td style={{ padding:'6px 8px', textAlign:'right', color:'#0f172a', fontWeight:700 }}>{fBRL(r.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

/* =========================================================
   ABA 2 — CONSULTA
   ========================================================= */
const QueryTab = ({ lancamentos }) => {
  const [fDest, setFDest] = useState('todos');
  const [fDesc, setFDesc] = useState('todas');
  const [fTipo, setFTipo] = useState('todos');
  const [fMes, setFMes] = useState('todos');
  const [fAno, setFAno] = useState('todos');

  const anos = useMemo(() => {
    const anosNaBase = [...new Set(lancamentos.map(l => l.data.split('-')[0]))].map(Number);
    const min = Math.min(...anosNaBase, 2026);
    const max = Math.max(...anosNaBase, 2030);
    return Array.from({ length: max - min + 1 }, (_, i) => String(min + i));
  }, [lancamentos]);

  const filt = useMemo(() => lancamentos.filter(l => {
    if (fDest !== 'todos' && l.destinoSigla !== fDest) return false;
    if (fDesc !== 'todas' && l.descricaoSigla !== fDesc) return false;
    if (fTipo !== 'todos' && l.tipoSigla !== fTipo) return false;
    const [y, m] = l.data.split('-');
    if (fAno !== 'todos' && y !== fAno) return false;
    if (fMes !== 'todos' && parseInt(m) !== parseInt(fMes)) return false;
    return true;
  }), [lancamentos, fDest, fDesc, fTipo, fMes, fAno]);

  const stats = useMemo(() => {
    const total = filt.reduce((s, l) => s + l.valor, 0);
    const qtd = filt.length;
    const vals = filt.map(l => l.valor);
    const maior = vals.length ? Math.max(...vals) : 0;
    const menor = vals.length ? Math.min(...vals) : 0;
    const medio = qtd > 0 ? total / qtd : 0;
    const tGeral = lancamentos.reduce((s, l) => s + l.valor, 0);
    let tMes = 0, tTri = 0;
    if (fMes !== 'todos' && fAno !== 'todos') {
      const m = parseInt(fMes);
      const tri = Math.ceil(m / 3);
      lancamentos.forEach(l => {
        const [y, mm] = l.data.split('-');
        if (y === fAno && parseInt(mm) === m) tMes += l.valor;
        if (y === fAno && Math.ceil(parseInt(mm) / 3) === tri) tTri += l.valor;
      });
    }
    return { total, qtd, maior, menor, medio, tGeral, tMes, tTri,
      pGeral: tGeral ? (total / tGeral * 100) : 0,
      pMes: tMes ? (total / tMes * 100) : 0,
      pTri: tTri ? (total / tTri * 100) : 0 };
  }, [filt, lancamentos, fMes, fAno]);

  const chartData = useMemo(() => {
    const m = {};
    filt.forEach(l => m[l.destinoSigla] = (m[l.destinoSigla] || 0) + l.valor);
    return Object.entries(m).map(([s, v]) => ({ name: DESTINOS[s]?.split(' ').pop(), sigla: s, valor: v })).sort((a, b) => b.valor - a.valor);
  }, [filt]);

  const catData = useMemo(() => {
    const m = {};
    filt.forEach(l => m[l.descricaoSigla] = (m[l.descricaoSigla] || 0) + l.valor);
    return Object.entries(m).map(([s, v]) => ({ name: DESCRICOES[s], sigla: s, valor: v, qtd: filt.filter(l => l.descricaoSigla === s).length })).sort((a, b) => b.valor - a.valor);
  }, [filt]);

  const tipoData = useMemo(() => {
    const ded = filt.filter(l => l.tipoSigla === 'D').reduce((s, l) => s + l.valor, 0);
    const nd  = filt.filter(l => l.tipoSigla === 'N').reduce((s, l) => s + l.valor, 0);
    const qDed = filt.filter(l => l.tipoSigla === 'D').length;
    const qNd  = filt.filter(l => l.tipoSigla === 'N').length;
    return [
      { name: 'Dedutível',     valor: ded, qtd: qDed, color: '#00205e' },
      { name: 'Não Dedutível', valor: nd,  qtd: qNd,  color: '#8b5cf6' },
    ];
  }, [filt]);

  const cols = [
    { key:'data', label:'Data', acc: r => fDate(r.data), sv: r => r.data },
    { key:'destino', label:'Destino', acc: r => DESTINOS[r.destinoSigla] },
    { key:'descricao', label:'Categoria', acc: r => DESCRICOES[r.descricaoSigla] },
    { key:'tipo', label:'Tipo', acc: r => TIPOS[r.tipoSigla], render: r => <Badge tipo={r.tipoSigla} /> },
    { key:'valor', label:'Valor', acc: r => r.valor, sv: r => r.valor, render: r => <span style={{ fontWeight:700, color:'#0f172a' }}>{fBRL(r.valor)}</span> },
  ];

  const hasFilters = fDest !== 'todos' || fDesc !== 'todas' || fTipo !== 'todos' || fMes !== 'todos' || fAno !== 'todos';

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
      {/* Filtros */}
      <div style={{
        background:'#fff', borderRadius:16, overflow:'hidden',
        boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
        border:'1px solid rgba(0,0,0,0.05)',
      }}>
        <div style={{ padding:'16px 20px 14px', borderBottom:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Filter size={14} style={{ color:'#64748b' }} />
            <span style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>Filtros de Consulta</span>
            {hasFilters && (
              <span style={{ background:'#3b82f6', color:'#fff', fontSize:10, fontWeight:700, padding:'2px 8px', borderRadius:20 }}>Ativo</span>
            )}
          </div>
          {hasFilters && (
            <button onClick={() => { setFDest('todos'); setFDesc('todas'); setFTipo('todos'); setFMes('todos'); setFAno('todos'); }}
              style={{ fontSize:11, fontWeight:600, color:'#64748b', background:'#f8fafc', border:'1.5px solid #e2e8f0', borderRadius:8, padding:'5px 12px', cursor:'pointer' }}>
              Limpar filtros
            </button>
          )}
        </div>
        <div style={{ padding:'16px 20px', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:14 }}>
          <Sel label="Destino" value={fDest} onChange={setFDest}>
            <option value="todos">Todos os destinos</option>
            {Object.entries(DESTINOS).map(([s, n]) => <option key={s} value={s}>{n}</option>)}
          </Sel>
          <Sel label="Categoria" value={fDesc} onChange={setFDesc}>
            <option value="todas">Todas as categorias</option>
            {Object.entries(DESCRICOES).map(([s, n]) => <option key={s} value={s}>{n}</option>)}
          </Sel>
          <Sel label="Tipo" value={fTipo} onChange={setFTipo}>
            <option value="todos">Todos os tipos</option>
            <option value="D">Dedutível</option>
            <option value="N">Não Dedutível</option>
          </Sel>
          <Sel label="Mês" value={fMes} onChange={setFMes}>
            <option value="todos">Todos os meses</option>
            {Array.from({length:12},(_,i)=>i+1).map(m => <option key={m} value={m}>{mnName(m)}</option>)}
          </Sel>
          <Sel label="Ano" value={fAno} onChange={setFAno}>
            <option value="todos">Todos os anos</option>
            {anos.map(a => <option key={a} value={a}>{a}</option>)}
          </Sel>
        </div>
      </div>

      {/* KPIs resultado */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:14 }}>
        <KPICard label="Total Filtrado" value={fBRL(stats.total)} sub={`${stats.qtd} lançamentos`} color="#00205e" bg="#e8edf7" icon={DollarSign} />
        <KPICard label="Maior Lançamento" value={fBRL(stats.maior)} color="#10b981" bg="#ecfdf5" icon={ArrowUp} />
        <KPICard label="Menor Lançamento" value={fBRL(stats.menor)} color="#f59e0b" bg="#fffbeb" icon={ArrowDown} />
        <KPICard label="Valor Médio" value={fBRL(stats.medio)} color="#8b5cf6" bg="#f5f3ff" icon={BarChart2} />
      </div>

      {/* % Cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:14 }}>
        {[
          { label:'% do Total Geral', val: stats.pGeral, ref: fBRL(stats.tGeral) },
          { label:'% do Total do Mês', val: fMes === 'todos' || fAno === 'todos' ? null : stats.pMes, ref: fMes === 'todos' || fAno === 'todos' ? 'Selecione mês e ano' : fBRL(stats.tMes) },
          { label:'% do Total do Trimestre', val: fMes === 'todos' || fAno === 'todos' ? null : stats.pTri, ref: fMes === 'todos' || fAno === 'todos' ? 'Selecione mês e ano' : fBRL(stats.tTri) },
        ].map(({ label, val, ref }) => (
          <div key={label} style={{
            background:'#fff', borderRadius:16, padding:'20px 22px',
            boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
            border:'1px solid rgba(0,0,0,0.05)',
          }}>
            <div style={{ fontSize:11, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:12 }}>{label}</div>
            <div style={{ fontSize:28, fontWeight:800, color: val !== null ? '#0f172a' : '#cbd5e1', letterSpacing:'-0.03em' }}>
              {val !== null ? val.toFixed(1) + '%' : '—'}
            </div>
            <div style={{ fontSize:11, color:'#64748b', marginTop:6, fontWeight:500 }}>{ref}</div>
          </div>
        ))}
      </div>

      {/* Gráficos resultado */}
      {filt.length > 0 && (
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          {/* Por Destino */}
          {chartData.length > 0 && (
            <ChartCard title={`Por Destino — ${stats.qtd} lançamentos`}>
              <BarChart data={chartData} margin={{ top:5, right:10, left:0, bottom:5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:10, fill:'#94a3b8' }} tickFormatter={fBRLShort} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTip />} cursor={{ fill:'rgba(59,130,246,0.06)', radius:4 }} />
                <Bar dataKey="valor" name="Total" radius={[6,6,0,0]}>
                  {chartData.map((e, i) => <Cell key={i} fill={DEST_COLORS[e.sigla] || '#3b82f6'} />)}
                </Bar>
              </BarChart>
            </ChartCard>
          )}

          {/* Por Categoria e Por Tipo lado a lado */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:16 }}>

            {/* Por Categoria */}
            {catData.length > 0 && (
              <div style={{ background:'#fff', borderRadius:16, overflow:'hidden', boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)', border:'1px solid rgba(0,0,0,0.05)' }}>
                <div style={{ padding:'16px 20px 14px', borderBottom:'1px solid #f1f5f9' }}>
                  <span style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>Por Categoria</span>
                </div>
                <div style={{ padding:'16px 20px' }}>
                  <div style={{ width:'100%', height:220 }}>
                    <ResponsiveContainer>
                      <BarChart data={catData} margin={{ top:5, right:10, left:0, bottom:5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="name" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize:10, fill:'#94a3b8' }} tickFormatter={fBRLShort} axisLine={false} tickLine={false} />
                        <Tooltip content={<ChartTip />} cursor={{ fill:'rgba(59,130,246,0.06)' }} />
                        <Bar dataKey="valor" name="Total" radius={[6,6,0,0]}>
                          {catData.map((_, i) => <Cell key={i} fill={DESC_COLORS[i % DESC_COLORS.length]} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Mini tabela categorias */}
                  <div style={{ marginTop:14, borderTop:'1px solid #f1f5f9', paddingTop:14, display:'flex', flexDirection:'column', gap:8 }}>
                    {catData.map((c, i) => (
                      <div key={c.sigla} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:8, minWidth:0 }}>
                          <span style={{ width:10, height:10, borderRadius:3, background: DESC_COLORS[i % DESC_COLORS.length], flexShrink:0 }} />
                          <span style={{ fontSize:12, fontWeight:600, color:'#374151', whiteSpace:'nowrap' }}>{c.name}</span>
                        </div>
                        <div style={{ display:'flex', gap:12, alignItems:'center', flexShrink:0 }}>
                          <span style={{ fontSize:11, color:'#94a3b8' }}>{c.qtd} lançamentos</span>
                          <span style={{ fontSize:12, fontWeight:700, color:'#0f172a' }}>{fBRL(c.valor)}</span>
                          <span style={{ fontSize:11, color:'#64748b', minWidth:38, textAlign:'right' }}>
                            {stats.total > 0 ? (c.valor / stats.total * 100).toFixed(1) : 0}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Por Tipo */}
            <div style={{ background:'#fff', borderRadius:16, overflow:'hidden', boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)', border:'1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ padding:'16px 20px 14px', borderBottom:'1px solid #f1f5f9' }}>
                <span style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>Por Tipo (Dedutibilidade)</span>
              </div>
              <div style={{ padding:'16px 20px' }}>
                <div style={{ width:'100%', height:220 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={tipoData} dataKey="valor" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={50} stroke="none" paddingAngle={4}>
                        {tipoData.map((e, i) => <Cell key={i} fill={e.color} />)}
                      </Pie>
                      <Tooltip content={<ChartTip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                {/* Mini tabela tipo */}
                <div style={{ marginTop:14, borderTop:'1px solid #f1f5f9', paddingTop:14, display:'flex', flexDirection:'column', gap:12 }}>
                  {tipoData.map(t => (
                    <div key={t.name} style={{ display:'flex', flexDirection:'column', gap:6 }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                          <span style={{ width:10, height:10, borderRadius:3, background: t.color, flexShrink:0 }} />
                          <span style={{ fontSize:12, fontWeight:700, color:'#374151' }}>{t.name}</span>
                          <span style={{ fontSize:11, color:'#94a3b8' }}>{t.qtd} lanç.</span>
                        </div>
                        <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                          <span style={{ fontSize:12, fontWeight:700, color:'#0f172a' }}>{fBRL(t.valor)}</span>
                          <span style={{ fontSize:11, color:'#64748b', minWidth:38, textAlign:'right' }}>
                            {stats.total > 0 ? (t.valor / stats.total * 100).toFixed(1) : 0}%
                          </span>
                        </div>
                      </div>
                      <div style={{ height:6, background:'#f1f5f9', borderRadius:99, overflow:'hidden' }}>
                        <div style={{ height:'100%', width: stats.total > 0 ? `${(t.valor/stats.total*100)}%` : '0%', background: t.color, borderRadius:99, transition:'width .4s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tabela */}
      <div style={{
        background:'#fff', borderRadius:16, overflow:'hidden',
        boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
        border:'1px solid rgba(0,0,0,0.05)',
      }}>
        <div style={{ padding:'16px 20px 14px', borderBottom:'1px solid #f1f5f9' }}>
          <span style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>Lançamentos Detalhados — {stats.qtd} registros</span>
        </div>
        <DataTable data={filt} columns={cols} pageSize={20} defSort={{ key:'data', dir:'desc' }} />
      </div>
    </div>
  );
};

/* =========================================================
   ABA 3 — BASE DE DADOS
   ========================================================= */
const DatabaseTab = ({ lancamentos, setLancamentos }) => {
  const [showForm, setShowForm] = useState(false);
  const emptyRow = () => ({ data: new Date().toISOString().split('T')[0], valor:'', destinoSigla:'L1', descricaoSigla:'E', tipoSigla:'D' });
  const [rows, setRows] = useState([emptyRow()]);
  const [errs, setErrs] = useState({});

  const save = () => {
    const e = {};
    rows.forEach((r, i) => {
      if (!r.data) e[`${i}-d`] = true;
      const v = parseFloat(r.valor);
      if (!r.valor || isNaN(v) || v <= 0) e[`${i}-v`] = true;
    });
    if (Object.keys(e).length) { setErrs(e); return; }
    setErrs({});
    const maxId = lancamentos.reduce((m, l) => Math.max(m, l.id||0), 0);
    const novos = rows.map((r, i) => ({ id: maxId+i+1, data:r.data, valor:parseFloat(r.valor), destinoSigla:r.destinoSigla, descricaoSigla:r.descricaoSigla, tipoSigla:r.tipoSigla }));
    setLancamentos([...lancamentos, ...novos]);
    setRows([emptyRow()]);
    setShowForm(false);
  };

  const del = (id) => { if (window.confirm('Excluir este lançamento?')) setLancamentos(lancamentos.filter(l => l.id !== id)); };
  const updRow = (i, k, v) => setRows(r => r.map((row, idx) => idx===i ? {...row,[k]:v} : row));

  const cols = [
    { key:'data', label:'Data', acc: r => fDate(r.data), sv: r => r.data },
    { key:'destino', label:'Destino', acc: r => DESTINOS[r.destinoSigla] },
    { key:'descricao', label:'Categoria', acc: r => DESCRICOES[r.descricaoSigla] },
    { key:'tipo', label:'Tipo', acc: r => TIPOS[r.tipoSigla], render: r => <Badge tipo={r.tipoSigla} /> },
    { key:'valor', label:'Valor', acc: r => r.valor, sv: r => r.valor, render: r => <span style={{ fontWeight:700, color:'#0f172a' }}>{fBRL(r.valor)}</span> },
    { key:'del', label:'', acc: ()=>'', render: r => (
      <button onClick={() => del(r.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'#cbd5e1', padding:4, borderRadius:6, transition:'color .1s' }}
        onMouseEnter={e => e.currentTarget.style.color='#ef4444'}
        onMouseLeave={e => e.currentTarget.style.color='#cbd5e1'}
        title="Excluir"><Trash2 size={14} /></button>
    )},
  ];

  const lineData = useMemo(() => {
    const by = {};
    lancamentos.forEach(l => {
      const [y, m] = l.data.split('-');
      const k = `${y}-${m}`;
      by[k] = (by[k]||0) + l.valor;
    });
    return Object.entries(by).map(([k, v]) => {
      const [y, m] = k.split('-');
      return { mes: `${mnName(parseInt(m))}/${y.slice(2)}`, sk:k, valor:v };
    }).sort((a,b) => a.sk.localeCompare(b.sk));
  }, [lancamentos]);

  const barData = useMemo(() => {
    const m = {};
    lancamentos.forEach(l => m[l.destinoSigla] = (m[l.destinoSigla]||0) + l.valor);
    return Object.entries(m).map(([s, v]) => ({ name: DESTINOS[s]?.split(' ').pop(), sigla:s, valor:v })).sort((a,b) => b.valor - a.valor);
  }, [lancamentos]);

  const btnPrimary = {
    display:'inline-flex', alignItems:'center', gap:6, padding:'10px 20px', borderRadius:10, fontSize:13, fontWeight:700, cursor:'pointer', border:'none',
    background:'#00205e', color:'#fff', boxShadow:'0 2px 8px rgba(0,32,94,0.25)',
  };
  const btnSecondary = {
    display:'inline-flex', alignItems:'center', gap:6, padding:'10px 20px', borderRadius:10, fontSize:13, fontWeight:700, cursor:'pointer',
    background:'#fff', color:'#374151', border:'1.5px solid #e2e8f0', boxShadow:'0 1px 3px rgba(0,0,0,0.06)',
  };

  const cellSel = (val, onChange, opts) => (
    <select value={val} onChange={e => onChange(e.target.value)}
      style={{ background:'#fff', border:'1.5px solid #e2e8f0', borderRadius:8, fontSize:12, padding:'7px 10px', color:'#0f172a', fontWeight:500, width:'100%' }}>
      {opts}
    </select>
  );

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
      <div style={{ display:'flex', justifyContent:'flex-end', gap:10 }}>
        <button style={btnPrimary} onClick={() => setShowForm(!showForm)}>
          <Plus size={15} /> {showForm ? 'Fechar Formulário' : 'Novo Lançamento'}
        </button>
      </div>

      {showForm && (
        <Card title="Adicionar Lançamentos em Lote">
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
              <thead>
                <tr style={{ background:'#f8fafc' }}>
                  {['Data *','Valor (R$) *','Destino','Categoria','Tipo',''].map(h => (
                    <th key={h} style={{ padding:'10px 10px', textAlign:'left', fontSize:11, fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.06em', borderBottom:'2px solid #e2e8f0' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} style={{ background: i%2===0?'#fff':'#fafbfc' }}>
                    <td style={{ padding:'6px 6px' }}>
                      <input type="date" value={row.data} onChange={e => updRow(i,'data',e.target.value)}
                        style={{ background:'#fff', border:`1.5px solid ${errs[`${i}-d`]?'#ef4444':'#e2e8f0'}`, borderRadius:8, fontSize:12, padding:'7px 10px', color:'#0f172a', fontWeight:500 }} />
                    </td>
                    <td style={{ padding:'6px 6px' }}>
                      <input type="number" step="0.01" min="0.01" placeholder="0,00" value={row.valor} onChange={e => updRow(i,'valor',e.target.value)}
                        style={{ background:'#fff', border:`1.5px solid ${errs[`${i}-v`]?'#ef4444':'#e2e8f0'}`, borderRadius:8, fontSize:12, padding:'7px 8px', color:'#0f172a', fontWeight:500, width:110 }} />
                    </td>
                    <td style={{ padding:'6px 6px' }}>{cellSel(row.destinoSigla, v => updRow(i,'destinoSigla',v), Object.entries(DESTINOS).map(([s,n]) => <option key={s} value={s}>{n}</option>))}</td>
                    <td style={{ padding:'6px 6px' }}>{cellSel(row.descricaoSigla, v => updRow(i,'descricaoSigla',v), Object.entries(DESCRICOES).map(([s,n]) => <option key={s} value={s}>{n}</option>))}</td>
                    <td style={{ padding:'6px 6px' }}>{cellSel(row.tipoSigla, v => updRow(i,'tipoSigla',v), [<option key="D" value="D">Dedutível</option>, <option key="N" value="N">Não Dedutível</option>])}</td>
                    <td style={{ padding:'6px 6px' }}>
                      <button onClick={() => setRows(r => r.filter((_,idx) => idx!==i))} disabled={rows.length===1}
                        style={{ background:'none', border:'none', cursor:'pointer', color:'#cbd5e1', padding:6, borderRadius:6 }}
                        onMouseEnter={e => e.currentTarget.style.color='#ef4444'}
                        onMouseLeave={e => e.currentTarget.style.color='#cbd5e1'}
                      ><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {Object.keys(errs).length > 0 && (
            <div style={{ color:'#ef4444', fontSize:12, marginTop:10, display:'flex', alignItems:'center', gap:6 }}>
              <AlertCircle size={14} /> Verifique os campos obrigatórios (data e valor maior que zero).
            </div>
          )}
          <div style={{ display:'flex', gap:10, marginTop:14 }}>
            <button style={btnSecondary} onClick={() => setRows(r => [...r, emptyRow()])}><Plus size={14} /> Adicionar linha</button>
            <button style={btnPrimary} onClick={save}><Save size={14} /> Salvar {rows.length > 1 ? `(${rows.length})` : 'lançamento'}</button>
          </div>
        </Card>
      )}

      <div style={{
        background:'#fff', borderRadius:16, overflow:'hidden',
        boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
        border:'1px solid rgba(0,0,0,0.05)',
      }}>
        <div style={{ padding:'16px 20px 14px', borderBottom:'1px solid #f1f5f9' }}>
          <span style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>Base de Dados Completa — {lancamentos.length} registros</span>
        </div>
        <DataTable data={lancamentos} columns={cols} pageSize={30} searchable defSort={{ key:'data', dir:'desc' }} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))', gap:16 }}>
        <ChartCard title="Evolução Mensal de Gastos" h={260}>
          <AreaChart data={lineData} margin={{ top:5, right:10, left:0, bottom:5 }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00205e" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#00205e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="mes" tick={{ fontSize:10, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:10, fill:'#94a3b8' }} tickFormatter={fBRLShort} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTip />} />
            <Area type="monotone" dataKey="valor" stroke="#00205e" strokeWidth={2.5} fill="url(#areaGrad)" name="Total mensal" dot={{ fill:'#00205e', r:3 }} activeDot={{ r:5 }} />
          </AreaChart>
        </ChartCard>
        <ChartCard title="Total por Destino" h={260}>
          <BarChart data={barData} margin={{ top:5, right:10, left:0, bottom:5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:10, fill:'#94a3b8' }} tickFormatter={fBRLShort} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTip />} cursor={{ fill:'rgba(59,130,246,0.06)' }} />
            <Bar dataKey="valor" name="Total" radius={[6,6,0,0]}>
              {barData.map((e, i) => <Cell key={i} fill={DEST_COLORS[e.sigla] || '#3b82f6'} />)}
            </Bar>
          </BarChart>
        </ChartCard>
      </div>
    </div>
  );
};

/* =========================================================
   ABA 4 — ENTREGAS
   ========================================================= */
const DeliveriesTab = ({ entregas, setEntregas }) => {
  const [showForm, setShowForm] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');
  const [viewing, setViewing] = useState(null);
  const fRef = useRef(null);

  const submit = async () => {
    setErr('');
    if (!titulo.trim()) return setErr('Informe um título.');
    if (!file) return setErr('Selecione um arquivo PDF.');
    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') return setErr('O arquivo deve ser PDF.');
    setSaving(true);
    try {
      const b64 = await fileToB64(file);
      const id = Date.now();
      await window.storage.set(STORAGE_KEY_PDF(id), b64);
      setEntregas([...entregas, { id, titulo:titulo.trim(), descricao:descricao.trim(), dataUpload:new Date().toISOString(), fileName:file.name, size:file.size }]);
      setTitulo(''); setDescricao(''); setFile(null);
      if (fRef.current) fRef.current.value = '';
      setShowForm(false);
    } catch { setErr('Erro ao salvar. Arquivo pode exceder 5MB.'); }
    setSaving(false);
  };

  const del = async (id) => {
    if (!window.confirm('Excluir esta entrega?')) return;
    try { await window.storage.delete(STORAGE_KEY_PDF(id)); } catch {}
    setEntregas(entregas.filter(e => e.id !== id));
  };

  const view = async (e) => {
    try {
      const r = await window.storage.get(STORAGE_KEY_PDF(e.id));
      if (r?.value) setViewing({ ...e, pdfData: r.value });
      else alert('PDF não encontrado.');
    } catch { alert('Erro ao carregar PDF.'); }
  };

  const btnPrimary = {
    display:'inline-flex', alignItems:'center', gap:6, padding:'10px 20px', borderRadius:10, fontSize:13, fontWeight:700, cursor:'pointer', border:'none',
    background:'#00205e', color:'#fff', boxShadow:'0 2px 8px rgba(0,32,94,0.25)',
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ fontSize:12, color:'#64748b', fontWeight:500 }}>{entregas.length} entrega(s) armazenada(s)</div>
        <button style={btnPrimary} onClick={() => setShowForm(!showForm)}>
          <Upload size={15} /> {showForm ? 'Fechar' : 'Adicionar Entrega'}
        </button>
      </div>

      {showForm && (
        <Card title="Nova Entrega">
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <Inp label="Título *" value={titulo} onChange={setTitulo} placeholder="Ex.: Relatório fiscal jan/2026" />
            <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
              <label style={{ fontSize:11, fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.07em' }}>Descrição</label>
              <textarea rows={3} value={descricao} onChange={e => setDescricao(e.target.value)} placeholder="Detalhes da entrega (opcional)..."
                style={{ background:'#fff', border:'1.5px solid #e2e8f0', borderRadius:10, color:'#0f172a', fontSize:13, fontWeight:500, padding:'10px 12px', outline:'none', resize:'vertical',
                  boxShadow:'0 1px 2px rgba(0,0,0,0.04)' }} />
            </div>
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.07em', display:'block', marginBottom:8 }}>Arquivo PDF *</label>
              <div style={{ border:'2px dashed #e2e8f0', borderRadius:10, padding:'20px', textAlign:'center', cursor:'pointer', transition:'border-color .15s, background .15s',
                background: file ? '#f0fdf4' : '#fafbfc' }}
                onClick={() => fRef.current?.click()}
                onMouseEnter={e => e.currentTarget.style.borderColor='#3b82f6'}
                onMouseLeave={e => e.currentTarget.style.borderColor=file?'#10b981':'#e2e8f0'}
              >
                <input ref={fRef} type="file" accept="application/pdf,.pdf" onChange={e => setFile(e.target.files[0])} style={{ display:'none' }} />
                {file ? (
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                    <CheckCircle2 size={18} style={{ color:'#10b981' }} />
                    <div>
                      <div style={{ fontSize:13, fontWeight:700, color:'#0f172a' }}>{file.name}</div>
                      <div style={{ fontSize:11, color:'#64748b' }}>{(file.size/1024).toFixed(1)} KB</div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <Upload size={24} style={{ color:'#94a3b8', margin:'0 auto 8px' }} />
                    <div style={{ fontSize:13, color:'#64748b', fontWeight:500 }}>Clique para selecionar o PDF</div>
                    <div style={{ fontSize:11, color:'#94a3b8', marginTop:4 }}>Máximo 5MB</div>
                  </div>
                )}
              </div>
            </div>
            {err && (
              <div style={{ color:'#ef4444', fontSize:12, display:'flex', alignItems:'center', gap:6 }}>
                <AlertCircle size={14} /> {err}
              </div>
            )}
            <div style={{ display:'flex', gap:10 }}>
              <button style={{ ...btnPrimary, opacity: saving ? 0.7 : 1 }} onClick={submit} disabled={saving}>
                {saving ? <span>Salvando…</span> : <><Save size={14} /> Salvar Entrega</>}
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Grid de cards de entrega */}
      {entregas.length === 0 && !showForm ? (
        <div style={{
          background:'#fff', borderRadius:16, padding:'60px 40px', textAlign:'center',
          boxShadow:'0 1px 3px rgba(0,0,0,0.06)', border:'1px solid rgba(0,0,0,0.05)',
        }}>
          <Package size={40} style={{ color:'#cbd5e1', margin:'0 auto 16px' }} />
          <div style={{ fontSize:14, fontWeight:600, color:'#94a3b8', marginBottom:6 }}>Nenhuma entrega ainda</div>
          <div style={{ fontSize:12, color:'#cbd5e1' }}>Clique em "Adicionar Entrega" para fazer upload de documentos PDF.</div>
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:14 }}>
          {entregas.map(e => (
            <div key={e.id} style={{
              background:'#fff', borderRadius:14, padding:'18px 20px', display:'flex', flexDirection:'column', gap:12,
              boxShadow:'0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
              border:'1px solid rgba(0,0,0,0.05)', transition:'transform .15s, box-shadow .15s',
            }}
              onMouseEnter={e2 => { e2.currentTarget.style.transform='translateY(-2px)'; e2.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.1)'; }}
              onMouseLeave={e2 => { e2.currentTarget.style.transform=''; e2.currentTarget.style.boxShadow='0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)'; }}
            >
              <div style={{ display:'flex', alignItems:'flex-start', gap:12 }}>
                <div style={{ background:'#e8edf7', borderRadius:10, padding:10, flexShrink:0 }}>
                  <FileText size={20} style={{ color:'#00205e' }} />
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:'#0f172a', marginBottom:2, wordBreak:'break-word' }}>{e.titulo}</div>
                  {e.descricao && <div style={{ fontSize:11, color:'#64748b', lineHeight:1.5 }}>{e.descricao}</div>}
                </div>
              </div>
              <div style={{ fontSize:11, color:'#94a3b8', borderTop:'1px solid #f1f5f9', paddingTop:10 }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <span>{e.fileName}</span>
                  <span>{e.size ? `${(e.size/1024).toFixed(0)}KB` : ''}</span>
                </div>
                <div style={{ marginTop:4 }}>{new Date(e.dataUpload).toLocaleDateString('pt-BR')}</div>
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button onClick={() => view(e)} style={{
                  flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:5,
                  padding:'8px', borderRadius:8, border:'1.5px solid #e2e8f0', background:'#fff',
                  color:'#374151', fontSize:12, fontWeight:600, cursor:'pointer', transition:'all .1s',
                }}
                  onMouseEnter={e2 => { e2.currentTarget.style.background='#eff6ff'; e2.currentTarget.style.borderColor='#3b82f6'; e2.currentTarget.style.color='#3b82f6'; }}
                  onMouseLeave={e2 => { e2.currentTarget.style.background='#fff'; e2.currentTarget.style.borderColor='#e2e8f0'; e2.currentTarget.style.color='#374151'; }}
                >
                  <Eye size={13} /> Visualizar
                </button>
                <button onClick={() => del(e.id)} style={{
                  padding:'8px 12px', borderRadius:8, border:'1.5px solid #fee2e2', background:'#fff',
                  color:'#ef4444', fontSize:12, fontWeight:600, cursor:'pointer', transition:'all .1s',
                }}
                  onMouseEnter={e2 => { e2.currentTarget.style.background='#fef2f2'; }}
                  onMouseLeave={e2 => { e2.currentTarget.style.background='#fff'; }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal PDF */}
      {viewing && (
        <div style={{ position:'fixed', inset:0, background:'rgba(15,23,42,0.7)', zIndex:100, display:'flex', flexDirection:'column', backdropFilter:'blur(4px)' }}>
          <div style={{ background:'#fff', padding:'14px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #e2e8f0' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <FileText size={16} style={{ color:'#00205e' }} />
              <span style={{ fontWeight:700, fontSize:14, color:'#0f172a' }}>{viewing.titulo}</span>
            </div>
            <div style={{ display:'flex', gap:8 }}>
              <a href={viewing.pdfData} target="_blank" rel="noreferrer"
                style={{ background:'#f8fafc', border:'1.5px solid #e2e8f0', borderRadius:8, color:'#374151', padding:'7px 14px', fontSize:12, fontWeight:600, textDecoration:'none', display:'flex', alignItems:'center', gap:5 }}>
                <Download size={13} /> Abrir em nova aba
              </a>
              <button onClick={() => setViewing(null)}
                style={{ background:'#f8fafc', border:'1.5px solid #e2e8f0', borderRadius:8, color:'#374151', padding:'7px 10px', cursor:'pointer', display:'flex', alignItems:'center' }}>
                <X size={15} />
              </button>
            </div>
          </div>
          <iframe src={viewing.pdfData} title={viewing.titulo} style={{ flex:1, width:'100%', border:'none', background:'#f8fafc' }} />
        </div>
      )}
    </div>
  );
};

/* =========================================================
   APP PRINCIPAL
   ========================================================= */
export default function App() {
  const [state, setState] = useState({ lancamentos: [], entregas: [] });
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState('overview');
  const [mobOpen, setMobOpen] = useState(false);

  useEffect(() => {
    const id = 'pc-dm-sans';
    if (!document.getElementById(id)) {
      const l = document.createElement('link');
      l.id = id; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(l);
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      let lanc = null, ent = [];
      try { const r = await window.storage.get(STORAGE_KEY_LANC); if (r?.value) lanc = JSON.parse(r.value); } catch {}
      try { const r = await window.storage.get(STORAGE_KEY_ENT); if (r?.value) ent = JSON.parse(r.value); } catch {}
      if (!lanc?.length) lanc = initialData;
      setState({ lancamentos: lanc, entregas: ent || [] });
      setLoaded(true);
    };
    load();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(STORAGE_KEY_LANC, JSON.stringify(state.lancamentos)); } catch {}
      try { await window.storage.set(STORAGE_KEY_ENT, JSON.stringify(state.entregas)); } catch {}
    })();
  }, [state, loaded]);

  const setL = (l) => setState(s => ({ ...s, lancamentos: l }));
  const setE = (e) => setState(s => ({ ...s, entregas: e }));

  const TABS = [
    { id:'overview', label:'Visão Geral', icon: LayoutDashboard },
    { id:'query', label:'Consulta', icon: Search },
    { id:'database', label:'Base de Dados', icon: Database },
    { id:'deliveries', label:'Entregas', icon: Package },
  ];

  const tabTitles = {
    overview: { main:'Visão Geral', sub:'Resumo completo do período' },
    query: { main:'Consulta', sub:'Filtre e analise os dados' },
    database: { main:'Base de Dados', sub:'Todos os lançamentos' },
    deliveries: { main:'Entregas', sub:'Documentos e arquivos PDF' },
  };

  if (!loaded) return (
    <div style={{ minHeight:'100vh', background:'#f0f4f8', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'DM Sans',system-ui,sans-serif" }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ width:40, height:40, border:'3px solid #e2e8f0', borderTopColor:'#00205e', borderRadius:'50%', animation:'spin 0.7s linear infinite', margin:'0 auto 16px' }} />
        <div style={{ color:'#64748b', fontSize:14, fontWeight:500 }}>Carregando dados…</div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  const curTab = tabTitles[tab];

  return (
    <div style={{ minHeight:'100vh', background:'#f0f4f8', fontFamily:"'DM Sans',system-ui,sans-serif", display:'flex', flexDirection:'column' }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        .tab-content { animation: fadeIn 0.25s ease; }
      `}</style>

      {/* Mobile top bar */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'#00205e', padding:'13px 16px', position:'sticky', top:0, zIndex:50, boxShadow:'0 2px 12px rgba(0,32,94,0.4)' }}>
        <div>
          <div style={{ color:'#fff', fontWeight:800, fontSize:15, letterSpacing:'-0.01em' }}>Painel Cruzadinha</div>
          <div style={{ color:'rgba(255,255,255,0.5)', fontSize:10, fontWeight:500 }}>Controle de Gastos</div>
        </div>
        <button onClick={() => setMobOpen(!mobOpen)} style={{ background:'rgba(255,255,255,0.12)', border:'none', color:'rgba(255,255,255,0.9)', cursor:'pointer', padding:'7px 9px', borderRadius:8 }}>
          <Menu size={20} />
        </button>
      </div>

      {mobOpen && (
        <div style={{ background:'#001a4d', zIndex:49, borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
          {TABS.map(t => { const Icon = t.icon; return (
            <button key={t.id} onClick={() => { setTab(t.id); setMobOpen(false); }}
              style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'13px 20px', background: tab===t.id?'rgba(255,255,255,0.12)':'none', border:'none',
                color: tab===t.id?'#fff':'rgba(255,255,255,0.6)', fontSize:13, fontWeight: tab===t.id?700:500, cursor:'pointer' }}>
              <Icon size={15} /> {t.label}
            </button>
          );})}
        </div>
      )}

      <div style={{ display:'flex', flex:1 }}>
        {/* Sidebar */}
        <aside style={{ width:228, background:'#00205e', minHeight:'calc(100vh - 0px)', display:'flex', flexDirection:'column', flexShrink:0, boxShadow:'4px 0 20px rgba(0,32,94,0.15)' }}>
          {/* Logo */}
          <div style={{ padding:'28px 22px 22px', borderBottom:'1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
              <div style={{ width:36, height:36, background:'rgba(255,255,255,0.15)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <BarChart2 size={18} style={{ color:'#fff' }} />
              </div>
              <div>
                <div style={{ color:'#fff', fontWeight:800, fontSize:15, letterSpacing:'-0.02em', lineHeight:1.2 }}>Painel Cruzadinha</div>
                <div style={{ color:'rgba(255,255,255,0.45)', fontSize:10, fontWeight:500, marginTop:1 }}>Controle de Gastos</div>
              </div>
            </div>
            {/* Mini stats */}
            <div style={{ background:'rgba(255,255,255,0.08)', borderRadius:10, padding:'10px 12px', marginTop:4 }}>
              <div style={{ fontSize:18, fontWeight:800, color:'#fff', letterSpacing:'-0.02em' }}>
                {fBRLShort(state.lancamentos.reduce((s,l) => s+l.valor, 0))}
              </div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,0.5)', marginTop:1, fontWeight:500 }}>{state.lancamentos.length} lançamentos · jan–mai/26</div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ padding:'12px 12px', flex:1 }}>
            <div style={{ fontSize:9, fontWeight:700, color:'rgba(255,255,255,0.3)', textTransform:'uppercase', letterSpacing:'0.1em', padding:'0 8px', marginBottom:8 }}>Navegação</div>
            {TABS.map(t => { const Icon = t.icon; const active = tab === t.id; return (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{
                  width:'100%', display:'flex', alignItems:'center', gap:10, padding:'11px 12px', borderRadius:10, border:'none', cursor:'pointer', marginBottom:2, transition:'all .15s',
                  background: active ? 'rgba(255,255,255,0.18)' : 'transparent',
                  color: active ? '#fff' : 'rgba(255,255,255,0.55)',
                  fontWeight: active ? 700 : 500, fontSize:13,
                  boxShadow: active ? 'inset 0 0 0 1px rgba(255,255,255,0.1)' : 'none',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background='rgba(255,255,255,0.08)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background='transparent'; }}
              >
                <Icon size={15} style={{ opacity: active ? 1 : 0.65, flexShrink:0 }} />
                <span style={{ flex:1, textAlign:'left' }}>{t.label}</span>
                {active && <span style={{ width:6, height:6, borderRadius:'50%', background:'rgba(255,255,255,0.7)', flexShrink:0 }} />}
              </button>
            );})}
          </nav>

          {/* Footer */}
          <div style={{ padding:'16px 22px', borderTop:'1px solid rgba(255,255,255,0.08)', fontSize:10, color:'rgba(255,255,255,0.3)', fontWeight:500 }}>
            {state.entregas.length} entregas armazenadas
          </div>
        </aside>

        {/* Main Content */}
        <main style={{ flex:1, padding:'28px 28px 40px', overflowX:'hidden', minWidth:0, minHeight:'100vh', background:'#f0f4f8' }}>
          {/* Page header */}
          <div style={{ marginBottom:24 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:4 }}>
              {React.createElement(TABS.find(t => t.id === tab)?.icon || LayoutDashboard, { size:14, style:{ color:'#64748b' } })}
              <span style={{ fontSize:11, fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.08em' }}>{curTab.sub}</span>
            </div>
            <div style={{ fontSize:26, fontWeight:800, color:'#0f172a', letterSpacing:'-0.03em' }}>{curTab.main}</div>
          </div>

          <div className="tab-content" key={tab}>
            {tab === 'overview'   && <OverviewTab lancamentos={state.lancamentos} />}
            {tab === 'query'      && <QueryTab lancamentos={state.lancamentos} />}
            {tab === 'database'   && <DatabaseTab lancamentos={state.lancamentos} setLancamentos={setL} />}
            {tab === 'deliveries' && <DeliveriesTab entregas={state.entregas} setEntregas={setE} />}
          </div>
        </main>
      </div>
    </div>
  );
}
