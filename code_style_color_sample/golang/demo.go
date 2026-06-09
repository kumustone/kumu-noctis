package main

import (
	"errors"
	"fmt"
	"os"
	"runtime"
	"strings"
	"time"
)

// --- Constants and Variables ---
const AppVersion = "1.0.0"

var debugMode = true

// --- Structs and Interfaces ---
type Config struct {
	Name   string
	Params map[string]string
}

type Runner interface {
	Run() error
}

// --- Custom Type implementing Runner ---
type App struct {
	Config Config
	Status string
}

func (a *App) LoadConfig(path string) error {
	defer fmt.Println("[INFO] LoadConfig finished.")

	if _, err := os.Stat(path); err != nil {
		return fmt.Errorf("file not found: %s", path)
	}

	a.Config = Config{
		Name:   "DemoApp",
		Params: map[string]string{"env": "dev", "debug": "true"},
	}

	if debugMode {
		fmt.Printf("[DEBUG] Loaded config: %+v\n", a.Config)
	}

	return nil
}

func (a *App) Run() error {
	if a.Status != "ready" {
		return errors.New("app not ready to run")
	}

	fmt.Println("[INFO] App is running...")
	return nil
}

// --- Utility Functions ---
func ParseEnv(s string) map[string]string {
	result := make(map[string]string)
	pairs := strings.Split(s, ";")
	for _, p := range pairs {
		if kv := strings.SplitN(p, "=", 2); len(kv) == 2 {
			result[strings.TrimSpace(kv[0])] = strings.TrimSpace(kv[1])
		}
	}
	return result
}

func safeExecute(fn func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println("[RECOVER] Recovered from panic:", r)
		}
	}()
	fn()
}

func startWorker(id int, ch chan<- string) {
	for i := 0; i < 3; i++ {
		ch <- fmt.Sprintf("Worker %d: step %d", id, i)
		time.Sleep(100 * time.Millisecond)
	}
}

// --- Main ---
func main() {
	fmt.Println("▶ Starting App v" + AppVersion)
	fmt.Println("✅ Running on:", runtime.GOOS)

	app := &App{Status: "ready"}

	err := app.LoadConfig("config.txt")
	if err != nil {
		fmt.Println("[ERROR]", err)
		return
	}

	safeExecute(func() {
		if err := app.Run(); err != nil {
			panic(err)
		}
	})

	// Anonymous function + goroutine + channel
	ch := make(chan string)
	for i := 1; i <= 2; i++ {
		go startWorker(i, ch)
	}

	go func() {
		for msg := range ch {
			fmt.Println(">>>", msg)
		}
	}()

	// Timer to stop the channel after some time
	time.AfterFunc(500*time.Millisecond, func() {
		close(ch)
	})

	time.Sleep(1 * time.Second)
	fmt.Println("✅ App finished.")
}
