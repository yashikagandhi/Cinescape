package main

import (
	"log"
	"net/http"
	"text/template"
)

func main() {
	log.SetFlags(log.LstdFlags | log.Lshortfile)
	// http.HandleFunc("/Cinescape", homePage)
	// http.HandleFunc("/YehPremMolLiya", YehPremMolLiya)

	// http.Handle("/images/", http.StripPrefix("/images/", http.FileServer(http.Dir("images"))))
	// http.Handle("/layout.css", http.FileServer(http.Dir(".")))

	fs := http.FileServer(http.Dir("."))
	log.Println("Loading web page")

	err := http.ListenAndServe(":5555", fs)
	if err != nil {
		log.Fatalf("error starting server: %s\n", err)
	}

}

func homePage(w http.ResponseWriter, r *http.Request) {
	renderTemplate(w, "index.html", nil)
}

// func YehPremMolLiya(w http.ResponseWriter, r *http.Request) {
// 	renderTemplate(w, "YehPremMolLiya.html", nil)
// }

func renderTemplate(w http.ResponseWriter, page string, data any) {

	tmpl := template.Must(template.ParseFiles(page))

	err := tmpl.Execute(w, data)
	if err != nil {
		http.Error(w, "Error rendering page", http.StatusInternalServerError)
		log.Println(err)
	}
}
