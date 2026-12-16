---
title: "Decrypt easySCP DB password"
description: "Ihr kennt vielleicht den Moment, ihr werde angesprochen oder habt selbst das Problem, dass man sein “root” Passwort vom MySQL Server verliert und entwendet – Passiert…"
date: 2015-07-10
topic: "Cloud & infrastructure"
topicSlug: "cloud"
lang: de
draft: false
---
Ihr kennt vielleicht den Moment, ihr werde angesprochen oder habt selbst das Problem, dass man sein “root” Passwort vom MySQL Server verliert und entwendet – Passiert natürlich nie ;), oder aber ihr migriert von einer anderen Version [easySCP](http://www.easyscp.net/forum/).

Wie dem auch sei, wenn ihr nun das Passwort nicht mehr haben solltet und aber trotzdem haben möchtet, dann gibt es hier einen kleinen aber sehr effizienten Trick das verschlüsselte Passwort von easySCP wieder zu entschlüsseln. Dafür benötigt ihr eigentlich nur euren “Key” und eure “IV” welche in der “config_DB.php” stehen, sowie das base64 verschlüsselte Passwort welches man haben möchte. Diese drei Werte müssen danach in dieses Code-Snippet eingefügt werden. Die stellen habe ich euch markiert.

```php
function decrypt_db_password($db_pass) {
  if ($db_pass == '') {
    return '';
  }
  if (extension_loaded('mcrypt')) {

    $text = @base64_decode($db_pass . "\\n");
    $td = @mcrypt_module_open(MCRYPT_BLOWFISH, '', MCRYPT_MODE_CBC, '');
    $key = "KEY";
    $iv = "IV";

    // Initialize encryption
    @mcrypt_generic_init($td, $key, $iv);
    // Decrypt encrypted string
    $decrypted = @mdecrypt_generic($td, $text);
    @mcrypt_module_close($td);

    // Show string
    return trim($decrypted);

  } else {
    throw new EasySCP_Exception(
    "Error: PHP extension 'mcrypt' not loaded!"
    );
  }
}

echo decrypt_db_password('base64 PW');
```

Diese Datei muss (über den Browser erreichbar) für die Zeit der Abfrage in den Webroot gelegt werden. Ausführen im Browser und schon hat man das Passwort in Klartext vor sich. Die Datei sollte danach wieder gelöscht werden, da nun auch andere über die Datei das Passwort auslesen können.

Was hier gemacht wird ist eigentlich relativ simpel, in der Funktion wird auf die selben Entschlüsselungsalgorythmen zugegriffen, welche auch easySCP nutzt. Hier sind es [base64_decode](http://php.net/manual/de/function.base64-decode.php) sowie Teile von [mcrypt](http://php.net/manual/de/book.mcrypt.php), einer php basierten Verschlüsselung.
