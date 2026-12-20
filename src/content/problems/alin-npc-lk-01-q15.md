---
id: "alin-npc-lk-01-q15"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 15
question_label: "D"
points: 30
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-01-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 5)"
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 6)"
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The Python starter code and the sample output are distributed through links outside the PDF, so they are not part of the transcription. The entry solves both SPLs and answers the analysis questions in closed form."
  - "The 30 points are printed once for the whole case study, which covers Soal 1 and Soal 2 together."
---

## Problem

D. Kerjakan Soal Studi Kasus di Bawah ini

Topik 1: Sistem Persamaan Linear

Pemanfaatan SPL pada Sistem Tampilan Perusahaan Kak Alin Tech Solutions

Perusahaan Kak Alin Tech Solutions sedang melakukan pengembangan sistem tampilan grafis. Seorang *graphics engineer* bernama Dek Kulus menemukan bahwa warna pada layar prototipe terlihat berbeda dari desain aslinya.

Setelah dilakukan penelusuran, diketahui bahwa sistem yang ada tidak menyimpan nilai warna piksel secara langsung dalam format RGB (Red, Green, Blue). Sebagai gantinya, sistem merekam setiap piksel dalam bentuk tiga sinyal warna campuran, yang masing-masing merupakan kombinasi linear dari R, G, dan B. Pendekatan ini digunakan dengan alasan efisiensi pemrosesan dan optimasi perangkat keras.

Dalam model RGB, setiap piksel direpresentasikan sebagai vektor berikut: $(R, G, B)$ dengan nilai intensitas masing-masing kanal berada pada rentang $0$ (tidak ada intensitas) hingga $1$ (intensitas maksimum). Sebagai contoh:

- merah murni: $(1, 0, 0)$
- putih: $(1, 1, 1)$
- hitam: $(0, 0, 0)$

Karena sinyal yang direkam merupakan hasil transformasi linear, proses untuk mengembalikan nilai RGB asli dapat dimodelkan menggunakan sistem persamaan linear.

**Soal 1: Rekonstruksi Nilai RGB pada Sistem Pemrosesan Warna**

Untuk sebuah piksel tertentu, sistem mencatat tiga sinyal warna sebagai berikut:

$$C_1 = 1.143, \quad C_2 = 0.704, \quad C_3 = 1.202$$

Hubungan antara sinyal yang direkam dan nilai RGB asli diberikan oleh persamaan:

$$\begin{aligned} C_1 &= 0.912R + 0.143G + 0.678B \\ C_2 &= 0.337R + 0.854G + 0.219B \\ C_3 &= 0.501R + 0.264G + 0.933B \end{aligned}$$

Koefisien pada setiap persamaan menunjukkan seberapa besar kontribusi masing-masing kanal warna terhadap sinyal yang direkam. Koefisien ini dapat berasal dari desain sensor, algoritma pemrosesan warna, atau transformasi yang dirancang secara khusus.

Agar piksel dapat ditampilkan dengan benar pada layar, Dek Kulus membutuhkan bantuan Anda untuk mereonstruksi nilai RGB asli dari sinyal-sinyal yang tersedia.

**Soal 2: Analisis Sistem Persamaan Linear pada Pemrosesan Warna**

Setelah berhasil merekonstruksi warna piksel pada sistem sebelumnya, *graphics engineer* tersebut mencoba menguji modul yang sama pada versi sensor warna yang berbeda. Untuk sebuah piksel tertentu, sensor mencatat sinyal warna:

$$C_1 = 0.6, \quad C_2 = 0.9, \quad C_3 = 1.2$$

Hubungan antara sinyal yang direkam dan nilai RGB diberikan oleh:

$$\begin{aligned} C_1 &= R + G + B \\ C_2 &= 2R + 2G + 2B \\ C_3 &= 2R + 3G + B \end{aligned}$$

(30 poin) Tugas Anda untuk kedua soal di atas adalah sebagai berikut:

1. Lengkapi kode Python yang diberikan untuk menyelesaikan SPL menggunakan Eliminasi Gauss-Jordan (lengkapi setiap bagian yang ditandai #TODO).
2. Pastikan algoritma berjalan dengan benar dengan mencetak hasil pada setiap langkah.
3. Analisis solusi SPL yang didapatkan dari kedua soal di atas.
4. Setelah Anda selesai membuat program, terdapat beberapa pertanyaan analisis pada Python Notebook. Jangan lupa untuk menjawab pertanyaan-pertanyaan tersebut!

Kode yang harus anda lengkapi ada pada link berikut ini. Contoh keluaran dari kode dapat anda lihat pada link berikut ini.

## Hint

Both soal are $3 \times 3$ systems. Row-reduce the augmented matrix, and watch the last row: a row $[0\ 0\ 0 \mid c]$ with $c \neq 0$ means the sensor readings are impossible.

## Solution

**Soal 1.** The augmented matrix is

$$\left[\begin{array}{ccc|c} 0.912 & 0.143 & 0.678 & 1.143 \\ 0.337 & 0.854 & 0.219 & 0.704 \\ 0.501 & 0.264 & 0.933 & 1.202 \end{array}\right].$$

Multiplying every row by $1000$ keeps the arithmetic exact. Applying Gauss-Jordan elimination gives the reduced row echelon form

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 0.526373 \\ 0 & 1 & 0 & 0.386817 \\ 0 & 0 & 1 & 0.896214 \end{array}\right],$$

so

$$R \approx 0.526373, \quad G \approx 0.386817, \quad B \approx 0.896214.$$

The exact values are $R = \frac{36398690}{69149983}$, $G = \frac{26748367}{69149983}$, $B = \frac{185919508}{207449949}$. The coefficient matrix has determinant $\frac{207449949}{500000000} \neq 0$, so the solution is unique. Every channel lies in $[0, 1]$, so this is a valid color, a blue-leaning shade. Substituting the values back, for example into the first equation, gives $0.912(0.526373) + 0.143(0.386817) + 0.678(0.896214) \approx 1.143$.

**Soal 2.** The augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 0.6 \\ 2 & 2 & 2 & 0.9 \\ 2 & 3 & 1 & 1.2 \end{array}\right].$$

The operation $R_2 \leftarrow R_2 - 2R_1$ gives the row $\left[\begin{array}{ccc|c} 0 & 0 & 0 & -0.3 \end{array}\right]$, that is the equation $0 = -0.3$. The system is inconsistent and has no solution.

The reason is structural: the second equation is twice the first one on the left-hand side, so it would require $C_2 = 2C_1$. The recorded signals give $2C_1 = 1.2$ but $C_2 = 0.9$, so no triple $(R, G, B)$ can produce these readings. In the Python code this is the case where the algorithm meets a zero pivot with a nonzero right-hand side and reports that the system has no solution.
