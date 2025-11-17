import React from 'react'
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuildingColumns,faFaceSmile,faRecycle,faCoins } from '@fortawesome/free-solid-svg-icons';

function Exprience_banner() {
  return (
    <>
    <div>
        <div className='row mt-4 w-100 m-0'>
            <div className='col-md-4 exprience-first-column'>
                <div className='container'>
                    <h2 className='exprience-skanda-header'>Why Skanda?</h2>
                    <p className='exprience-skanda-content'>There's more than one reason <br /> to be confident.</p>
                </div>
            </div>
            <div className='col-md-8 p-0 exprience-second-column'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-5 exprience-card-full'>
                        <div>
                        <FontAwesomeIcon icon={faBuildingColumns} className='exprience-skanda-icon' />
                        </div>
                        <div className='text-start'>
                            <h1 className='exprience-second-card-header'>50+</h1>
                            <h6 className='exprience-second-card-header-1'>Banks</h6>
                        </div>
                        </div>
                        <div className='col-md-5 exprience-card-full-1'>
                        <div>
                        <FontAwesomeIcon icon={faFaceSmile} className='exprience-skanda-icon' />
                        </div>
                        <div className='text-start'>
                            <h1 className='exprience-second-card-header'>1000+ </h1>
                            <h6 className='exprience-second-card-header-1'>Happy customers</h6>
                        </div>
                        </div>
                        <div className='col-md-5 exprience-card-full-2'>
                        <div>
                        <FontAwesomeIcon icon={faRecycle} className='exprience-skanda-icon' />
                        </div>
                        <div className='text-start'>
                            <h1 className='exprience-second-card-header'>100%</h1>
                            <h6 className='exprience-second-card-header-1'>Hassle free service</h6>
                        </div>
                        </div>
                        <div className='col-md-5 exprience-card-full-1 exprience-card-full-2'>
                        <div>
                        <FontAwesomeIcon icon={faCoins} className='exprience-skanda-icon' />
                        </div>
                        <div className='text-start'>
                            <h1 className='exprience-second-card-header'>50%</h1>
                            <h6 className='exprience-second-card-header-1'>Exclusive Offers & Rates</h6>
                        </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Exprience_banner;