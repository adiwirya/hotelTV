package models

import "time"

type Room struct {
	ID        int64     `json:"id"`
	Number    int64     `json:"number"`
	Guest     string    `json:"guest"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
