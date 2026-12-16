// Format teks: [Indonesia, English]
export const lessons = [
  {
    title: ['Peta pekerjaan dan cara apply', 'The job map and how to apply'],
    blocks: [
      ['Pekerjaan AI training generalist: Anda meninjau jawaban AI, mengecek akurasi, memperbaiki prompt, dan memberi rating.', 'Generalist AI training: you review AI answers, check accuracy, refine prompts, and rate outputs.'],
      ['Alurnya pendek: buat akun, kerjakan assessment singkat yang berfungsi sebagai wawancara, lalu dapat akses proyek jika lulus.', 'The flow is short: create an account, take a short assessment that works as the interview, then get project access if you pass.'],
      ['Platform serupa memakai pola yang sama, jadi skill di kursus ini berlaku di mana saja, tidak hanya di satu platform.', 'Similar platforms use the same pattern, so the skills in this course transfer beyond a single platform.'],
      ['Waspada penipuan: jangan pernah membayar untuk bisa bekerja, dan login hanya di domain resmi.', 'Beware of scams: never pay to get work, and only log in on the official domain.'],
    ],
    quiz: { q: ['Mana tanda penipuan?', 'Which one is a scam sign?'], o: [['Diminta membayar biaya pendaftaran', 'Asked to pay a sign-up fee'], ['Ada assessment singkat', 'A short assessment'], ['Bekerja dari rumah', 'Working from home']], a: 0, why: ['Platform yang sah tidak meminta uang dari pekerja.', 'A legitimate platform does not ask workers for money.'] },
  },
  {
    title: ['Baca instruksi dengan teliti', 'Read instructions carefully'],
    blocks: [
      ['Sebagian besar kegagalan terjadi karena satu syarat terlewat, bukan karena kurang pintar.', 'Most failures come from one missed requirement, not from lack of ability.'],
      ['Baca dua kali. Pertama untuk gambaran besar, kedua sambil menandai kata perintah: must, do not, at least, at most, format.', 'Read twice. First for the big picture, then while marking command words: must, do not, at least, at most, format.'],
      ['Ubah instruksi menjadi daftar periksa, lalu centang satu per satu sebelum mengirim.', 'Turn the instructions into a checklist and tick each item before you submit.'],
    ],
    quiz: { q: ['Instruksi: "Write exactly three sentences, formal tone, no bullet points." Mana yang benar?', 'Instruction: "Write exactly three sentences, formal tone, no bullet points." Which is correct?'], o: [['Empat kalimat formal', 'Four formal sentences'], ['Tiga kalimat formal tanpa poin', 'Three formal sentences, no bullets'], ['Tiga poin formal', 'Three formal bullet points']], a: 1, why: ['Hanya pilihan ini memenuhi ketiga syarat sekaligus.', 'Only this option meets all three requirements.'] },
    task: 'Instruction: Write exactly three sentences about coffee, in a formal tone, with no bullet points. Write your answer, then list each requirement you checked.',
  },
  {
    title: ['Menulis prompt yang bagus', 'Writing a strong prompt'],
    blocks: [
      ['Prompt yang baik jelas, spesifik, dan punya satu tujuan yang bisa diperiksa.', 'A good prompt is clear, specific, and has one checkable goal.'],
      ['Tambahkan konteks, format hasil, dan batasan. Jika tugasnya menguji model, buat soal dengan jawaban benar yang tegas.', 'Add context, output format, and constraints. If the task is to test a model, write a question with a definite correct answer.'],
      ['Hindari prompt kabur seperti "tell me about tax".', 'Avoid vague prompts like "tell me about tax".'],
    ],
    quiz: { q: ['Mana prompt yang lebih baik?', 'Which prompt is better?'], o: ['Explain taxes.', 'In 120 words, explain to a freelancer how US quarterly estimated tax works, with one numeric example.'], a: 1, why: ['Ada audiens, batas kata, topik sempit, dan contoh angka.', 'It has an audience, word limit, narrow topic, and a numeric example.'] },
    task: 'Rewrite this vague prompt into a strong one: "Tell me about tax."',
  },
  {
    title: ['Fact-checking', 'Fact-checking'],
    blocks: [
      ['Jawaban AI sering terdengar yakin padahal salah. Pecah jawaban menjadi klaim kecil, lalu periksa satu per satu.', 'AI answers often sound confident while being wrong. Split the answer into small claims and check each one.'],
      ['Prioritaskan angka, tanggal, nama, dan kutipan. Cari sumber primer: situs resmi, jurnal, data pemerintah.', 'Prioritize numbers, dates, names, and quotes. Look for primary sources: official sites, journals, government data.'],
      ['Jika tidak bisa diverifikasi, tandai sebagai tidak terverifikasi. Jangan menebak.', 'If you cannot verify it, mark it as unverified. Do not guess.'],
    ],
    quiz: { q: ['Langkah pertama fact-check jawaban panjang?', 'First step when fact-checking a long answer?'], o: [['Pecah menjadi klaim yang bisa diperiksa', 'Split into checkable claims'], ['Percaya jika nadanya yakin', 'Trust it if the tone is confident'], ['Cek kalimat pertama saja', 'Check only the first sentence']], a: 0, why: ['Klaim kecil lebih mudah diverifikasi dengan sumber.', 'Small claims are easier to verify against sources.'] },
    task: 'AI answer: "The Great Wall of China is visible from space with the naked eye and is about 50,000 km long." List the claims and say which are doubtful and why.',
  },
  {
    title: ['Menilai dan menjelaskan', 'Rating and explaining'],
    blocks: [
      ['Penilaian Anda berguna jika alasannya jelas. Nilai berdasarkan akurasi, kelengkapan, kepatuhan instruksi, dan kejelasan.', 'Your rating is only useful if the reasoning is clear. Judge by accuracy, completeness, instruction following, and clarity.'],
      ['Pola alasan: temuan, bukti, dampak. Contoh: "Response A says X, but the source says Y, so it is inaccurate."', 'Reasoning pattern: finding, evidence, impact. Example: "Response A says X, but the source says Y, so it is inaccurate."'],
      ['Gunakan kalimat pendek dalam bahasa Inggris sederhana. Jelas lebih penting daripada indah.', 'Use short sentences in plain English. Clear matters more than fancy.'],
    ],
    quiz: { q: ['Mana penjelasan rating terbaik?', 'Which rating explanation is best?'], o: ['A is better.', 'Response A is better because it follows the word limit, while B exceeds it by 40 words.'], a: 1, why: ['Ada temuan dan bukti yang bisa diperiksa.', 'It gives a finding and checkable evidence.'] },
    task: 'Response A: 90 words, correct. Response B: 140 words, correct, but the limit was 100 words. Write a 2-3 sentence rating explanation in English.',
  },
  {
    title: ['Simulasi assessment dan setelah lulus', 'Assessment practice and after you pass'],
    blocks: [
      ['Saat assessment: siapkan waktu tenang, baca instruksi penuh, dan jangan terburu-buru. Kualitas lebih penting daripada kecepatan.', 'During the assessment: set aside quiet time, read the full instructions, and do not rush. Quality matters more than speed.'],
      ['Latihan di bawah meniru tugas nyata: tulis penilaian Anda sendiri lalu minta umpan balik AI.', 'The practice below mimics a real task: write your own evaluation, then ask for AI feedback.'],
      ['Setelah lulus: pilih proyek sesuai kemampuan, ikuti panduan proyek, catat jam kerja dengan jujur. Pekerjaan tidak dijamin selalu tersedia.', 'After you pass: pick projects that fit your skills, follow project guidelines, log hours honestly. Work is not guaranteed to be always available.'],
    ],
    quiz: { q: ['Prioritas saat assessment?', 'Priority during the assessment?'], o: [['Kualitas dan ketelitian', 'Quality and care'], ['Selesai secepat mungkin', 'Finish as fast as possible'], ['Menyalin jawaban AI', 'Copy an AI answer']], a: 0, why: ['Penilai mencari ketelitian dan alasan yang jelas.', 'Reviewers look for care and clear reasoning.'] },
    task: 'Pick any short AI answer you know. Write a 3-sentence rating explanation using finding, evidence, impact.',
  },
];
