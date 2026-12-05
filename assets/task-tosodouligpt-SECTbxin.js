const n=`Το **TosodoulikoGPT** είναι ένα πρόγραμμα τεχνητής νοημοσύνης που γράφει κείμενο, όπως το ChatGPT. Τέτοια προγράμματα λέγονται **γλωσσικά μοντέλα**: τους δίνετε την αρχή ενός κειμένου και γράφουν τη συνέχεια, λέξη-λέξη.

Το TosodoulikoGPT είναι όμως πολύ πιο μικρό. Το ChatGPT έχει εκατοντάδες δισεκατομμύρια παραμέτρους και έχει διαβάσει σχεδόν όλο το διαδίκτυο. Το TosodoulikoGPT έχει περίπου 10 εκατομμύρια και έχει διαβάσει μόνο ελληνικά κείμενα.

Υπάρχει και μια ακόμη διαφορά. Το ChatGPT έχει εκπαιδευτεί επιπλέον να ακολουθεί οδηγίες, γι' αυτό καταλαβαίνει όταν του ζητάτε κάτι. Το TosodoulikoGPT δεν έχει περάσει αυτό το στάδιο. Γράφει σωστά ελληνικά, αλλά αν του γράψετε:

\`\`\`
δρόμος ουσιαστικό γενική πληθυντικός
\`\`\`

δεν καταλαβαίνει τι του ζητάτε και συνεχίζει με ό,τι του έρθει.

**Ο στόχος σας:** να του μάθετε να κλίνει λέξεις. Δηλαδή, στο παραπάνω παράδειγμα η πιο πιθανή συνέχεια για το μοντέλο θα πρέπει να είναι «δρόμων». Ολόκληρη η ερώτηση, με τις 8 επιλογές της:

<div class="not-prose my-4 space-y-1.5 rounded-md border px-3 py-2.5 text-sm"><div><span class="font-medium">δρόμος</span> <span class="text-muted-foreground">· ουσιαστικό γενική πληθυντικός</span></div><div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4"><span class="rounded border px-2 py-1 border-transparent bg-muted">δρόμος</span><span class="rounded border px-2 py-1 border-transparent bg-muted">δρομών</span><span class="rounded border px-2 py-1 border-transparent bg-muted">δρόμοι</span><span class="rounded border px-2 py-1 border-transparent bg-muted">δρόμους</span><span class="rounded border px-2 py-1 border-transparent bg-muted">δρόμου</span><span class="rounded border px-2 py-1 border-transparent bg-muted">δρόμο</span><span class="rounded border px-2 py-1 border-transparent bg-muted">δρόμεων</span><span class="rounded border px-2 py-1 border-green-600 bg-green-100 text-green-900 dark:border-green-500 dark:bg-green-900/40 dark:text-green-200 font-medium">δρόμων</span></div></div>

Τρεις όροι που θα συναντήσετε:

- **Παράμετροι:** οι αριθμοί μέσα στο μοντέλο. Το μοντέλο δεν έχει μέσα του κανόνες γραμμένους από κάποιον άνθρωπο: για να μαντέψει την επόμενη λέξη κάνει πράξεις με το κείμενο και με αυτούς τους αριθμούς, και από τις τιμές τους εξαρτάται τι θα γράψει. Το TosodoulikoGPT έχει περίπου 10 εκατομμύρια. **Εκπαίδευση** σημαίνει να δείχνουμε στο μοντέλο παραδείγματα και, μετά από κάθε λάθος, να αλλάζουμε λίγο τις τιμές τους ώστε την επόμενη φορά να πλησιάσει τη σωστή απάντηση. Έτσι έμαθε το TosodoulikoGPT να γράφει ελληνικά, διαβάζοντας ελληνικά κείμενα.
- **Adapter:** λίγες *επιπλέον* παράμετροι που προσθέτουμε στο μοντέλο. Τις αρχικές 10 εκατομμύρια δεν τις πειράζουμε· εκπαιδεύουμε μόνο τον adapter.
- **Tokenizer:** πριν διαβάσει το κείμενο, το μοντέλο το κόβει σε κομματάκια, τα **tokens**. Για παράδειγμα, το «σουπλίνος» γίνεται \`σου\` + \`π\` + \`λί\` + \`νος\`, ενώ το «δρόμος» είναι ένα μόνο token.

**Τι υποβάλλετε:** ένα εκπαιδευμένο μοντέλο. Συγκεκριμένα, μας δίνετε μόνο τις παραμέτρους που προσθέσατε στο αρχικό μοντέλο, το οποίο σας δίνουμε και δεν έχει μάθει να κλίνει λέξεις. Αυτές οι επιπλέον παράμετροι λέγονται adapter. Τι είναι ένας adapter, πώς φτιάχνεται και πώς εκπαιδεύεται θα το βρείτε στο [notebook του οδηγού](https://colab.research.google.com/github/greek-ai-olympiad/greek-ai-olympiad.github.io/blob/main/files/tosodouligpt/notebook_odigos.ipynb).

## Η ερώτηση

- **Είσοδος:** μια λέξη, η μορφή που ζητάμε (π.χ. «ουσιαστικό γενική πληθυντικός») και **8 επιλογές**.
- **Έξοδος:** ποια από τις 8 είναι η σωστή.

Πρώτα με μια πραγματική λέξη, το «πιγκουίνος»:

<div class="not-prose my-4 space-y-1.5 rounded-md border px-3 py-2.5 text-sm"><div><span class="font-medium">πιγκουίνος</span> <span class="text-muted-foreground">· ουσιαστικό γενική πληθυντικός</span></div><div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4"><span class="rounded border px-2 py-1 border-transparent bg-muted">πιγκουίνεων</span><span class="rounded border px-2 py-1 border-transparent bg-muted">πιγκουίνους</span><span class="rounded border px-2 py-1 border-transparent bg-muted">πιγκουίνο</span><span class="rounded border px-2 py-1 border-green-600 bg-green-100 text-green-900 dark:border-green-500 dark:bg-green-900/40 dark:text-green-200 font-medium">πιγκουίνων</span><span class="rounded border px-2 py-1 border-transparent bg-muted">πιγκουίνοι</span><span class="rounded border px-2 py-1 border-transparent bg-muted">πιγκουίνου</span><span class="rounded border px-2 py-1 border-transparent bg-muted">πιγκουινών</span><span class="rounded border px-2 py-1 border-transparent bg-muted">πιγκουίνος</span></div></div>

Σωστό είναι το **«πιγκουίνων»**. Ο κανόνας: αρσενικό σε -ος με τον τόνο στην παραλήγουσα· στη γενική πληθυντικού παίρνει **-ων** και ο τόνος **μένει στην ίδια συλλαβή**.

Τώρα με μια φανταστική λέξη, το «σουπλίνος». Δεν υπάρχει, αλλά μοιάζει με το «πιγκουίνος», άρα κλίνεται με τον ίδιο κανόνα:

<div class="not-prose my-4 space-y-1.5 rounded-md border px-3 py-2.5 text-sm"><div><span class="font-medium">σουπλίνος</span> <span class="text-muted-foreground">· ουσιαστικό γενική πληθυντικός</span></div><div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4"><span class="rounded border px-2 py-1 border-transparent bg-muted">σουπλινών</span><span class="rounded border px-2 py-1 border-transparent bg-muted">σουπλίνος</span><span class="rounded border px-2 py-1 border-transparent bg-muted">σουπλίνοι</span><span class="rounded border px-2 py-1 border-transparent bg-muted">σουπλίνεων</span><span class="rounded border px-2 py-1 border-transparent bg-muted">σουπλίνο</span><span class="rounded border px-2 py-1 border-transparent bg-muted">σουπλίνου</span><span class="rounded border px-2 py-1 border-green-600 bg-green-100 text-green-900 dark:border-green-500 dark:bg-green-900/40 dark:text-green-200 font-medium">σουπλίνων</span><span class="rounded border px-2 py-1 border-transparent bg-muted">σουπλίνους</span></div></div>

Σωστό είναι το **«σουπλίνων»**. Οι λάθος επιλογές δεν είναι τυχαίες: είναι άλλες πτώσεις της ίδιας λέξης, η σωστή κατάληξη με τον τόνο σε λάθος συλλαβή («σουπλινών»), ή η κατάληξη της ίδιας πτώσης σε άλλη κλίση («σουπλίνεων»). Άρα δεν αρκεί το μοντέλο να ξέρει ότι η γενική πληθυντικού τελειώνει σε -ων. Πρέπει να **αναγνωρίσει σε ποια κλίση ανήκει η λέξη** και να εφαρμόσει τον κανόνα της, μαζί με τον κανόνα του τονισμού.

**Πώς διαλέγει το μοντέλο.** Για κάθε επιλογή, το μοντέλο εκτιμά πόσο πιθανό είναι αυτή να είναι η συνέχεια, και διαλέγει την επιλογή με τη μεγαλύτερη πιθανότητα. (Τεχνικά: διαβάζει τη γραμμή «σουπλίνος ουσιαστικό γενική πληθυντικός *επιλογή*» και αθροίζει τις λογαριθμικές πιθανότητες των tokens της επιλογής και της αλλαγής γραμμής που ακολουθεί.) Χωρίς adapter το μοντέλο κάνει λάθος και στις τρεις λέξεις παραπάνω: για το «δρόμος» διαλέγει «δρόμου», για το «πιγκουίνος» και το «σουπλίνος» τη λάθος πτώση. Συνολικά απαντά σωστά περίπου στο 30% των ερωτήσεων.

## Επίπεδα

Ο βαθμολογητής θα κάνει στο μοντέλο δικές του ερωτήσεις, με φανταστικές λέξεις που δεν έχετε δει. Άρα δεν αρκεί να μάθει απέξω κάποιες λέξεις: πρέπει να μάθει τον κανόνα.

- **Πραγματικές λέξεις** (5% του βαθμού): 300 ερωτήσεις με πραγματικά ουσιαστικά και επίθετα. Είναι από το [UniMorph](https://unimorph.github.io/), ένα ελεύθερο λεξικό με τις κλίσεις των λέξεων. Από εκεί μπορείτε να πάρετε και παραδείγματα για να εκπαιδεύσετε το μοντέλο.
- **Φανταστικές λέξεις** (δεν μετράει στον βαθμό): 10 λυμένα παραδείγματα με λέξεις που **δεν υπάρχουν**, όπως το «σουπλίνος». Καθεμία δείχνει μια δύσκολη περίπτωση: τόνο που μετακινείται («θαλασσών», «αγγέλου», «προσώπων»), ουδέτερο σε -ος («εδάφους»), συλλαβή που προστίθεται («καφέδες»), πληθυντικό σε -εις, επίθετο σε -ύς.
- **Φανταστικές λέξεις (κρυφό)** (95% του βαθμού): 1.000 ερωτήσεις με άλλες φανταστικές λέξεις, από όλες τις κλίσεις ουσιαστικών και επιθέτων. Κάθε κλίση εμφανίζεται τόσο συχνά όσο και στις πραγματικές λέξεις. Βαθμολογείται μετά τον διαγωνισμό.

Τις ερωτήσεις των δύο πρώτων επιπέδων, μαζί με τις σωστές απαντήσεις, τις βλέπετε στη διαδραστική διεπαφή δίπλα και στο αρχείο \`items.json\`. Μπορείτε να εκπαιδεύσετε πάνω τους, αλλά έτσι ανεβαίνει ο βαθμός μόνο σε αυτά τα δύο επίπεδα. Το κρυφό επίπεδο έχει άλλες λέξεις.

Δέκα φανταστικές λέξεις δεν φτάνουν για να εκπαιδεύσετε τον adapter. Αν θέλετε περισσότερες, θα πρέπει να τις φτιάξετε εσείς.

## Από πού έρχεται η ιδέα

Οι φανταστικές λέξεις είναι το **τεστ wug** της Jean Berko (1958). Έδειχνε σε παιδιά ένα ζωάκι και έλεγε «αυτό είναι ένα *wug*». Μετά έδειχνε δύο και έλεγε «τώρα έχουμε δύο…». Τα παιδιά απαντούσαν «*wugs*». Τη λέξη δεν την είχαν ακούσει ποτέ, άρα δεν μπορεί να την είχαν αποστηθίσει: είχαν μάθει τον κανόνα.

- J. Berko (1958), [The Child's Learning of English Morphology](https://doi.org/10.1080/00437956.1958.11659661), *Word* 14:150–177.
- A. Anastasopoulos και G. Neubig (2019), [Pushing the Limits of Low-Resource Morphological Inflection](https://aclanthology.org/D19-1091/), EMNLP 2019.

## Ο adapter

Ο adapter σας είναι τύπου **LoRA**, όπως αυτός του [notebook του οδηγού](https://colab.research.google.com/github/greek-ai-olympiad/greek-ai-olympiad.github.io/blob/main/files/tosodouligpt/notebook_odigos.ipynb). Οι κανόνες:

- **Θέσεις:** οι 12 του οδηγού, \`0.attn\`, \`0.proj\`, …, \`5.proj\`. Διαλέγετε εσείς σε ποιες θα βάλετε adapter.
- **Τάξη $r$:** από 1 έως 16 σε κάθε θέση.
- **Όριο:** 100.000 παράμετροι συνολικά. Μια θέση \`attn\` κοστίζει $1.280 \\times r$ και μια \`proj\` κοστίζει $640 \\times r$.

Δεξιά, πάνω από τις Υποβολές, υπάρχουν δύο notebooks:

- Το **[notebook της άσκησης](https://colab.research.google.com/github/greek-ai-olympiad/greek-ai-olympiad.github.io/blob/main/files/tosodouligpt/notebook.ipynb)** φορτώνει το μοντέλο και τις ερωτήσεις, μετράει πόσες απαντά σωστά το μοντέλο με τον adapter σας, και γράφει το \`submission.json\` που ανεβάζετε.
- Ο **[οδηγός](https://colab.research.google.com/github/greek-ai-olympiad/greek-ai-olympiad.github.io/blob/main/files/tosodouligpt/notebook_odigos.ipynb)** είναι ένα ξεχωριστό παράδειγμα. Μαθαίνει στο TosodoulikoGPT να γράφει ελληνικές παροιμίες, και δείχνει βήμα βήμα πώς προσθέτουμε έναν adapter, πώς τον εκπαιδεύουμε και πώς ελέγχουμε αν έμαθε.

<!-- right-column -->

## Υποβολή

Ανεβάζετε ένα αρχείο \`submission.json\` με έναν adapter για κάθε επίπεδο. Το notebook της άσκησης το γράφει για εσάς. Μοιάζει έτσι:

\`\`\`json
{"lexeis": {"5.attn": {"A": "…", "B": "…"}, "5.proj": {"A": "…", "B": "…"}}, "fantastikes": {…}, "krifes": {…}}
\`\`\`

Οι πίνακες είναι γραμμένοι σε float16 και base64. Αν βάλετε \`{}\` σε ένα επίπεδο, βαθμολογείται το μοντέλο χωρίς adapter. Ένας adapter που ξεπερνά το όριο ή έχει λάθος σχήμα παίρνει μηδέν. Η βαθμολόγηση γίνεται στον browser σας και διαρκεί 1 με 2 λεπτά: μην κλείσετε τη σελίδα μέχρι να εμφανιστεί ο βαθμός.

## Αξιολόγηση

Σε κάθε επίπεδο μετράμε την **ακρίβεια** $a$: το ποσοστό των ερωτήσεων στις οποίες το μοντέλο με τον adapter σας διαλέγει τη σωστή επιλογή. Ο βαθμός είναι

$$100 \\cdot x^2, \\qquad x = \\frac{a - a_0}{a_1 - a_0},$$

όπου $a_0$ η ακρίβεια του μοντέλου χωρίς adapter και $a_1$ η μεγαλύτερη από την ακρίβεια της λύσης της επιτροπής και της καλύτερης υποβολής. Το $x$ κόβεται στο διάστημα από 0 έως 1, οπότε ο βαθμός είναι από 0 έως 100.

## Μοντέλο και δεδομένα

- Το μοντέλο: [odychlapanis/tosodouliko-gpt](https://huggingface.co/odychlapanis/tosodouliko-gpt) (MIT).
- Οι κλίσεις: [UniMorph, ελληνικά](https://github.com/unimorph/ell) (CC BY-SA 3.0). Μπορείτε να χρησιμοποιήσετε όποια δεδομένα θέλετε, και δεδομένα που φτιάχνετε εσείς.
`;export{n as default};
