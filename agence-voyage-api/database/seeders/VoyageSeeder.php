<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Voyage;

class VoyageSeeder extends Seeder
{
    public function run(): void
    {
        $voyages = [
            // Europe
            ['titre' => 'Voyage à Paris', 'destination' => 'Paris, France', 'prix' => 1500, 'places' => 20, 'depart' => '2026-06-01', 'retour' => '2026-06-08', 'desc' => 'Découvrez la ville lumière avec ses monuments emblématiques.'],
            ['titre' => 'Voyage à Rome', 'destination' => 'Rome, Italie', 'prix' => 1200, 'places' => 15, 'depart' => '2026-06-10', 'retour' => '2026-06-17', 'desc' => 'Explorez la capitale italienne et ses merveilles antiques.'],
            ['titre' => 'Voyage à Barcelone', 'destination' => 'Barcelone, Espagne', 'prix' => 1300, 'places' => 18, 'depart' => '2026-06-15', 'retour' => '2026-06-22', 'desc' => 'Profitez de la culture catalane et des plages méditerranéennes.'],
            ['titre' => 'Voyage à Londres', 'destination' => 'Londres, UK', 'prix' => 1800, 'places' => 20, 'depart' => '2026-07-01', 'retour' => '2026-07-08', 'desc' => 'Découvrez la capitale britannique et ses icônes culturelles.'],
            ['titre' => 'Voyage à Amsterdam', 'destination' => 'Amsterdam, Pays-Bas', 'prix' => 1400, 'places' => 15, 'depart' => '2026-07-05', 'retour' => '2026-07-12', 'desc' => 'Explorez les canaux et musées de la capitale néerlandaise.'],
            ['titre' => 'Voyage à Berlin', 'destination' => 'Berlin, Allemagne', 'prix' => 1100, 'places' => 20, 'depart' => '2026-07-10', 'retour' => '2026-07-17', 'desc' => 'Découvrez l\'histoire fascinante de la capitale allemande.'],
            ['titre' => 'Voyage à Vienne', 'destination' => 'Vienne, Autriche', 'prix' => 1350, 'places' => 15, 'depart' => '2026-07-15', 'retour' => '2026-07-22', 'desc' => 'La ville de la musique classique et des palais impériaux.'],
            ['titre' => 'Voyage à Prague', 'destination' => 'Prague, République Tchèque', 'prix' => 1000, 'places' => 18, 'depart' => '2026-07-20', 'retour' => '2026-07-27', 'desc' => 'La ville dorée d\'Europe centrale.'],
            ['titre' => 'Voyage à Lisbonne', 'destination' => 'Lisbonne, Portugal', 'prix' => 1100, 'places' => 20, 'depart' => '2026-08-01', 'retour' => '2026-08-08', 'desc' => 'Découvrez la capitale portugaise et ses quartiers historiques.'],
            ['titre' => 'Voyage à Athènes', 'destination' => 'Athènes, Grèce', 'prix' => 1250, 'places' => 15, 'depart' => '2026-08-05', 'retour' => '2026-08-12', 'desc' => 'Explorez le berceau de la civilisation occidentale.'],

            // Moyen-Orient
            ['titre' => 'Voyage à Dubai', 'destination' => 'Dubai, UAE', 'prix' => 3000, 'places' => 15, 'depart' => '2026-07-10', 'retour' => '2026-07-17', 'desc' => 'Profitez du luxe et des merveilles de Dubai.'],
            ['titre' => 'Voyage à Istanbul', 'destination' => 'Istanbul, Turquie', 'prix' => 2000, 'places' => 25, 'depart' => '2026-08-05', 'retour' => '2026-08-12', 'desc' => 'Explorez la culture et l\'histoire d\'Istanbul entre Europe et Asie.'],
            ['titre' => 'Voyage à Abu Dhabi', 'destination' => 'Abu Dhabi, UAE', 'prix' => 2800, 'places' => 15, 'depart' => '2026-08-10', 'retour' => '2026-08-17', 'desc' => 'Découvrez la capitale des Émirats et sa mosquée majestueuse.'],
            ['titre' => 'Voyage à Doha', 'destination' => 'Doha, Qatar', 'prix' => 2500, 'places' => 12, 'depart' => '2026-09-01', 'retour' => '2026-09-08', 'desc' => 'Explorez la modernité et la tradition qatarienne.'],

            // Afrique
            ['titre' => 'Voyage à Marrakech', 'destination' => 'Marrakech, Maroc', 'prix' => 800, 'places' => 25, 'depart' => '2026-06-20', 'retour' => '2026-06-27', 'desc' => 'Découvrez la magie de la ville rouge et ses souks.'],
            ['titre' => 'Voyage au Caire', 'destination' => 'Cairo, Egypte', 'prix' => 1100, 'places' => 20, 'depart' => '2026-07-01', 'retour' => '2026-07-08', 'desc' => 'Visitez les pyramides et les trésors de l\'Egypte ancienne.'],
            ['titre' => 'Voyage à Casablanca', 'destination' => 'Casablanca, Maroc', 'prix' => 700, 'places' => 20, 'depart' => '2026-07-15', 'retour' => '2026-07-22', 'desc' => 'Découvrez la métropole économique du Maroc.'],
            ['titre' => 'Voyage à Tunis', 'destination' => 'Tunis, Tunisie', 'prix' => 900, 'places' => 18, 'depart' => '2026-08-01', 'retour' => '2026-08-08', 'desc' => 'Explorez la médina de Tunis et ses plages magnifiques.'],
            ['titre' => 'Voyage à Nairobi', 'destination' => 'Nairobi, Kenya', 'prix' => 2200, 'places' => 12, 'depart' => '2026-09-10', 'retour' => '2026-09-17', 'desc' => 'Safari et découverte de la faune africaine.'],
            ['titre' => 'Voyage au Cap', 'destination' => 'Cape Town, Afrique du Sud', 'prix' => 2500, 'places' => 15, 'depart' => '2026-10-01', 'retour' => '2026-10-08', 'desc' => 'Découvrez la ville arc-en-ciel et le Cap de Bonne Espérance.'],

            // Asie
            ['titre' => 'Voyage à Tokyo', 'destination' => 'Tokyo, Japon', 'prix' => 6000, 'places' => 10, 'depart' => '2026-09-01', 'retour' => '2026-09-10', 'desc' => 'Explorez la capitale japonaise entre tradition et modernité.'],
            ['titre' => 'Voyage à Bangkok', 'destination' => 'Bangkok, Thaïlande', 'prix' => 2500, 'places' => 20, 'depart' => '2026-08-15', 'retour' => '2026-08-22', 'desc' => 'Découvrez les temples dorés et la cuisine thaïlandaise.'],
            ['titre' => 'Voyage à Bali', 'destination' => 'Bali, Indonésie', 'prix' => 2800, 'places' => 15, 'depart' => '2026-09-05', 'retour' => '2026-09-15', 'desc' => 'L\'île des dieux avec ses rizières et temples sacrés.'],
            ['titre' => 'Voyage à Singapour', 'destination' => 'Singapour', 'prix' => 3500, 'places' => 12, 'depart' => '2026-09-20', 'retour' => '2026-09-27', 'desc' => 'La cité-état ultramoderne d\'Asie du Sud-Est.'],
            ['titre' => 'Voyage à Pékin', 'destination' => 'Pékin, Chine', 'prix' => 3000, 'places' => 15, 'depart' => '2026-10-05', 'retour' => '2026-10-12', 'desc' => 'Visitez la Grande Muraille et la Cité Interdite.'],
            ['titre' => 'Voyage à Mumbai', 'destination' => 'Mumbai, Inde', 'prix' => 1800, 'places' => 18, 'depart' => '2026-10-10', 'retour' => '2026-10-17', 'desc' => 'Découvrez la ville des rêves et la culture indienne.'],
            ['titre' => 'Voyage à Seoul', 'destination' => 'Seoul, Corée du Sud', 'prix' => 3200, 'places' => 12, 'depart' => '2026-10-15', 'retour' => '2026-10-22', 'desc' => 'K-pop, temples et gastronomie coréenne.'],

            // Amériques
            ['titre' => 'Voyage à New York', 'destination' => 'New York, USA', 'prix' => 5000, 'places' => 10, 'depart' => '2026-07-20', 'retour' => '2026-07-27', 'desc' => 'La ville qui ne dort jamais — Times Square, Central Park et plus.'],
            ['titre' => 'Voyage à Los Angeles', 'destination' => 'Los Angeles, USA', 'prix' => 4500, 'places' => 12, 'depart' => '2026-08-20', 'retour' => '2026-08-27', 'desc' => 'Hollywood, plages et soleil californien.'],
            ['titre' => 'Voyage à Miami', 'destination' => 'Miami, USA', 'prix' => 4000, 'places' => 15, 'depart' => '2026-09-15', 'retour' => '2026-09-22', 'desc' => 'Plages, art déco et vie nocturne animée.'],
            ['titre' => 'Voyage à Rio', 'destination' => 'Rio de Janeiro, Brésil', 'prix' => 3500, 'places' => 15, 'depart' => '2026-10-20', 'retour' => '2026-10-27', 'desc' => 'Le Christ Rédempteur, Copacabana et le carnaval.'],
            ['titre' => 'Voyage à Cancún', 'destination' => 'Cancún, Mexique', 'prix' => 3000, 'places' => 18, 'depart' => '2026-11-01', 'retour' => '2026-11-08', 'desc' => 'Plages turquoise et ruines mayas du Yucatan.'],

            // Océanie
            ['titre' => 'Voyage à Sydney', 'destination' => 'Sydney, Australie', 'prix' => 7000, 'places' => 10, 'depart' => '2026-11-10', 'retour' => '2026-11-20', 'desc' => 'L\'Opéra, le Harbour Bridge et les plages australiennes.'],
        ];

        foreach ($voyages as $v) {
            Voyage::create([
                'titre'              => $v['titre'],
                'description'        => $v['desc'],
                'destination'        => $v['destination'],
                'prix'               => $v['prix'],
                'date_depart'        => $v['depart'],
                'date_retour'        => $v['retour'],
                'places_disponibles' => $v['places'],
            ]);
        }
    }
}